export type AiProvider = 'gemini' | 'openai';
export type AiContentType = 'ca' | 'gcert';

export interface AiDebugEntry {
  requestId: string;
  timestamp: string;
  provider: AiProvider | 'local';
  model: string;
  endpoint: string;
  httpStatus: number;
  contentType: string;
  rawLength: number;
  durationMs: number;
  retries: number;
  parserUsed: 'gemini_parser' | 'openai_parser' | 'http_safe_json' | 'local_parser';
  validationPassed: boolean;
  ok: boolean;
  errorCode?: string;
  message?: string;
}

export interface SafeHttpParseResult<T = Record<string, unknown>> {
  ok: boolean;
  data: T | null;
  error?: string;
  errorCode?:
    | 'EMPTY_RESPONSE'
    | 'NON_JSON_CONTENT_TYPE'
    | 'INVALID_JSON'
    | 'HTTP_ERROR'
    | 'API_KEY_ERROR'
    | 'RATE_LIMIT'
    | 'METHOD_NOT_ALLOWED'
    | 'STATIC_HOST_HTML';
  rawLength: number;
  isHtml: boolean;
}

export interface ParsedAiContentResult {
  ok: boolean;
  data: Record<string, unknown> | null;
  rawTextLength: number;
  parserUsed: 'gemini_parser' | 'openai_parser';
  errorCode?:
    | 'EMPTY_RESPONSE'
    | 'INVALID_JSON'
    | 'REFUSAL'
    | 'MALFORMED_WRAPPER'
    | 'VALIDATION_FAILED';
  error?: string;
  validationErrors?: string[];
}

/**
 * Redact anything resembling an API key, Bearer token, or secret before
 * showing messages in the UI or storing entries in the Admin API Debug Log.
 */
export function redactSensitiveText(input: unknown): string {
  const raw = typeof input === 'string' ? input : String(input ?? '');
  return raw
    .replace(/\b(sk-[a-zA-Z0-9_\-]{8,})\b/g, 'sk-***REDACTED***')
    .replace(/\b(AIza[0-9A-Za-z\-_]{10,})\b/g, 'AIza***REDACTED***')
    .replace(/(Bearer\s+)[A-Za-z0-9\-._~+/]+=*/gi, '$1***REDACTED***')
    .replace(/((?:api[_-]?key|token|secret)\s*[:=]\s*["']?)[^"',\s&]{6,}/gi, '$1***REDACTED***')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 400);
}

/**
 * Extract a JSON object or array from raw model output, supporting:
 * 1. Direct JSON
 * 2. Markdown code fences (```json ... ```)
 * 3. Prose-wrapped JSON ({ ... } or [ ... ])
 */
export function extractSafeJsonObject(rawText: string): unknown | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const candidate = fenceMatch ? fenceMatch[1].trim() : trimmed;

  if (candidate.startsWith('{') || candidate.startsWith('[')) {
    try {
      return JSON.parse(candidate) as unknown;
    } catch {
      // Fall through to bracket slicing
    }
  }

  const firstObj = trimmed.indexOf('{');
  const lastObj = trimmed.lastIndexOf('}');
  if (firstObj !== -1 && lastObj > firstObj) {
    try {
      return JSON.parse(trimmed.slice(firstObj, lastObj + 1)) as unknown;
    } catch {
      // Fall through
    }
  }

  const firstArr = trimmed.indexOf('[');
  const lastArr = trimmed.lastIndexOf(']');
  if (firstArr !== -1 && lastArr > firstArr) {
    try {
      return JSON.parse(trimmed.slice(firstArr, lastArr + 1)) as unknown;
    } catch {
      return null;
    }
  }

  return null;
}

/**
 * Safely parse an HTTP response body without EVER calling response.json() blindly
 * on empty, HTML, or malformed payloads.
 */
export function parseSafeHttpJsonResponse<T = Record<string, unknown>>(
  rawBody: string,
  httpStatus: number,
  contentType: string,
): SafeHttpParseResult<T> {
  const trimmed = rawBody.trim();
  const rawLength = rawBody.length;
  const ctLower = (contentType || '').toLowerCase();
  const isHtml =
    ctLower.includes('text/html') ||
    trimmed.startsWith('<!doctype') ||
    trimmed.startsWith('<!DOCTYPE') ||
    trimmed.startsWith('<html');

  if (httpStatus === 405) {
    return {
      ok: false,
      data: null,
      rawLength,
      isHtml,
      errorCode: 'METHOD_NOT_ALLOWED',
      error:
        'HTTP 405 Method Not Allowed: This static hosting deployment does not run backend POST /api routes. Use "Copy Ready Prompt" + "Instant Local Parse", or open the AI Studio server URL to auto-generate directly into your shared Firebase database.',
    };
  }

  if (!trimmed) {
    return {
      ok: false,
      data: null,
      rawLength,
      isHtml: false,
      errorCode: httpStatus === 401 || httpStatus === 403 ? 'API_KEY_ERROR' : 'EMPTY_RESPONSE',
      error:
        httpStatus >= 400
          ? `Server returned HTTP ${httpStatus} with an empty response body.`
          : 'Server returned an empty response body (no JSON input).',
    };
  }

  if (isHtml) {
    return {
      ok: false,
      data: null,
      rawLength,
      isHtml: true,
      errorCode: 'STATIC_HOST_HTML',
      error:
        'Received an HTML page instead of JSON. On a static host (e.g. Cloudflare Workers), server-side AI API routes are unavailable—use "Copy Ready Prompt" + "Instant Local Parse".',
    };
  }

  const jsonContent = ctLower.includes('application/json') || ctLower.includes('+json');
  const parsed = jsonContent ? tryParseStrictJson<T>(trimmed) : (extractSafeJsonObject(trimmed) as T | null);

  if (parsed === null || typeof parsed !== 'object') {
    return {
      ok: false,
      data: null,
      rawLength,
      isHtml: false,
      errorCode: jsonContent ? 'INVALID_JSON' : 'NON_JSON_CONTENT_TYPE',
      error: jsonContent
        ? `Invalid JSON received from server (HTTP ${httpStatus}).`
        : `Unexpected content-type "${contentType || 'unknown'}" (HTTP ${httpStatus}): ${redactSensitiveText(trimmed).slice(0, 140)}`,
    };
  }

  if (httpStatus < 200 || httpStatus >= 300) {
    const rec = parsed as Record<string, unknown>;
    const nestedErr = rec.error;
    const msg =
      typeof nestedErr === 'string'
        ? nestedErr
        : nestedErr && typeof nestedErr === 'object' && typeof (nestedErr as Record<string, unknown>).message === 'string'
          ? String((nestedErr as Record<string, unknown>).message)
          : `Request failed with HTTP ${httpStatus}.`;
    const code =
      httpStatus === 401 || httpStatus === 403
        ? 'API_KEY_ERROR'
        : httpStatus === 429
          ? 'RATE_LIMIT'
          : 'HTTP_ERROR';
    return {
      ok: false,
      data: parsed,
      rawLength,
      isHtml: false,
      errorCode: code,
      error: redactSensitiveText(msg),
    };
  }

  return {
    ok: true,
    data: parsed,
    rawLength,
    isHtml: false,
  };
}

function tryParseStrictJson<T>(text: string): T | null {
  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

function isNonEmptyString(val: unknown): val is string {
  return typeof val === 'string' && val.trim().length > 0;
}

function hasBilingualText(val: unknown): boolean {
  if (typeof val === 'string') return val.trim().length > 0;
  if (!val || typeof val !== 'object') return false;
  const obj = val as Record<string, unknown>;
  return isNonEmptyString(obj.gu) && isNonEmptyString(obj.en);
}

/**
 * Validate structured AI content payload before returning to UI or saving to Firestore.
 */
export function validateAiContentPayload(
  contentType: AiContentType,
  data: unknown,
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { valid: false, errors: ['AI output must be a valid JSON object.'] };
  }
  const obj = data as Record<string, unknown>;

  if (!hasBilingualText(obj.title)) {
    errors.push('Missing bilingual title (title.gu and title.en required).');
  }

  if (contentType === 'ca') {
    if (!hasBilingualText(obj.inShort) && !hasBilingualText(obj.summary)) {
      errors.push('Missing bilingual summary (inShort.gu and inShort.en required).');
    }
    if (!Array.isArray(obj.keyFacts) && !Array.isArray(obj.story)) {
      errors.push('Missing content body (keyFacts or story array required).');
    }
    if (Array.isArray(obj.mcqs)) {
      obj.mcqs.forEach((mcq, idx) => {
        if (!mcq || typeof mcq !== 'object') {
          errors.push(`MCQ #${idx + 1} is not an object.`);
          return;
        }
        const q = mcq as Record<string, unknown>;
        if (!hasBilingualText(q.question)) {
          errors.push(`MCQ #${idx + 1} is missing question text.`);
        }
        if (!Array.isArray(q.options) || q.options.length < 4) {
          errors.push(`MCQ #${idx + 1} must include 4 options.`);
        }
        const ci = Number(q.correctIndex);
        if (!Number.isInteger(ci) || ci < 0 || ci > 3) {
          errors.push(`MCQ #${idx + 1} has invalid correctIndex (must be 0-3).`);
        }
      });
    }
  } else {
    if (!hasBilingualText(obj.quickBrief) && !hasBilingualText(obj.summary)) {
      errors.push('Missing bilingual quickBrief (gu and en required).');
    }
    if (!Array.isArray(obj.theorySections) || obj.theorySections.length === 0) {
      errors.push('Missing theorySections array for GCERT chapter.');
    }
    if (Array.isArray(obj.mcqs)) {
      obj.mcqs.forEach((mcq, idx) => {
        if (!mcq || typeof mcq !== 'object') {
          errors.push(`GCERT MCQ #${idx + 1} is not an object.`);
          return;
        }
        const q = mcq as Record<string, unknown>;
        if (!hasBilingualText(q.question)) {
          errors.push(`GCERT MCQ #${idx + 1} is missing question text.`);
        }
        if (!Array.isArray(q.options) || q.options.length < 4) {
          errors.push(`GCERT MCQ #${idx + 1} must include 4 options.`);
        }
        const ci = Number(q.correctIndex);
        if (!Number.isInteger(ci) || ci < 0 || ci > 3) {
          errors.push(`GCERT MCQ #${idx + 1} has invalid correctIndex (must be 0-3).`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Extract raw text from a Gemini Interactions API response object.
 * Supports `output_text` as well as trailing `model_output` steps.
 */
export function extractGeminiInteractionText(interaction: unknown): string {
  if (!interaction || typeof interaction !== 'object') return '';
  const obj = interaction as Record<string, unknown>;

  if (typeof obj.output_text === 'string' && obj.output_text.trim().length > 0) {
    return obj.output_text.trim();
  }

  if (Array.isArray(obj.steps)) {
    const chunks: string[] = [];
    for (const step of obj.steps) {
      if (!step || typeof step !== 'object') continue;
      const s = step as Record<string, unknown>;
      if (s.type !== 'model_output' && s.type !== 'output') continue;
      if (typeof s.text === 'string' && s.text.trim()) {
        chunks.push(s.text.trim());
      } else if (Array.isArray(s.content)) {
        for (const block of s.content) {
          if (block && typeof block === 'object') {
            const b = block as Record<string, unknown>;
            if (b.type === 'text' && typeof b.text === 'string' && b.text.trim()) {
              chunks.push(b.text.trim());
            }
          }
        }
      }
    }
    if (chunks.length > 0) return chunks.join('\n').trim();
  }

  if (Array.isArray(obj.outputs)) {
    const chunks: string[] = [];
    for (const out of obj.outputs) {
      if (out && typeof out === 'object') {
        const o = out as Record<string, unknown>;
        if (typeof o.text === 'string' && o.text.trim()) {
          chunks.push(o.text.trim());
        }
      }
    }
    if (chunks.length > 0) return chunks.join('\n').trim();
  }

  return '';
}

/**
 * Dedicated Gemini response parser: extracts text from Interaction object or raw string,
 * safely parses JSON (without throwing on empty input), and validates schema.
 */
export function parseGeminiInteractionResponse(
  interactionOrText: unknown,
  contentType: AiContentType,
): ParsedAiContentResult {
  const rawText =
    typeof interactionOrText === 'string'
      ? interactionOrText.trim()
      : extractGeminiInteractionText(interactionOrText);

  if (!rawText) {
    return {
      ok: false,
      data: null,
      rawTextLength: 0,
      parserUsed: 'gemini_parser',
      errorCode: 'EMPTY_RESPONSE',
      error: 'Gemini returned an empty response body.',
    };
  }

  const parsed = extractSafeJsonObject(rawText);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      ok: false,
      data: null,
      rawTextLength: rawText.length,
      parserUsed: 'gemini_parser',
      errorCode: 'INVALID_JSON',
      error: 'Gemini response did not contain valid JSON object.',
    };
  }

  const obj = parsed as Record<string, unknown>;
  const validation = validateAiContentPayload(contentType, obj);
  if (!validation.valid) {
    return {
      ok: false,
      data: obj,
      rawTextLength: rawText.length,
      parserUsed: 'gemini_parser',
      errorCode: 'VALIDATION_FAILED',
      error: `Gemini JSON failed validation: ${validation.errors[0]}`,
      validationErrors: validation.errors,
    };
  }

  return {
    ok: true,
    data: obj,
    rawTextLength: rawText.length,
    parserUsed: 'gemini_parser',
  };
}

/**
 * Dedicated ChatGPT / OpenAI response parser: safely checks HTTP status, empty body,
 * JSON wrapper (`choices[0].message.content`), refusal flags, JSON extraction, and schema validation.
 */
export function parseOpenAiChatResponse(
  rawBody: string,
  httpStatus: number,
  contentTypeHeader: string,
  contentType: AiContentType,
): ParsedAiContentResult {
  const safeWrapper = parseSafeHttpJsonResponse<Record<string, unknown>>(
    rawBody,
    httpStatus,
    contentTypeHeader,
  );

  if (!safeWrapper.ok || !safeWrapper.data) {
    return {
      ok: false,
      data: null,
      rawTextLength: safeWrapper.rawLength,
      parserUsed: 'openai_parser',
      errorCode: safeWrapper.errorCode === 'EMPTY_RESPONSE' ? 'EMPTY_RESPONSE' : 'MALFORMED_WRAPPER',
      error: safeWrapper.error || `OpenAI returned invalid HTTP ${httpStatus} response.`,
    };
  }

  const choices = safeWrapper.data.choices;
  if (!Array.isArray(choices) || choices.length === 0) {
    return {
      ok: false,
      data: null,
      rawTextLength: safeWrapper.rawLength,
      parserUsed: 'openai_parser',
      errorCode: 'EMPTY_RESPONSE',
      error: 'OpenAI response contained no choices.',
    };
  }

  const firstChoice = choices[0] as Record<string, unknown> | undefined;
  const message = firstChoice?.message as Record<string, unknown> | undefined;

  if (typeof message?.refusal === 'string' && message.refusal.trim()) {
    return {
      ok: false,
      data: null,
      rawTextLength: safeWrapper.rawLength,
      parserUsed: 'openai_parser',
      errorCode: 'REFUSAL',
      error: redactSensitiveText(message.refusal),
    };
  }

  let contentText = '';
  if (typeof message?.content === 'string') {
    contentText = message.content.trim();
  } else if (Array.isArray(message?.content)) {
    contentText = message.content
      .map((part) => {
        if (part && typeof part === 'object') {
          const p = part as Record<string, unknown>;
          return typeof p.text === 'string' ? p.text : '';
        }
        return '';
      })
      .join('\n')
      .trim();
  }

  if (!contentText) {
    return {
      ok: false,
      data: null,
      rawTextLength: safeWrapper.rawLength,
      parserUsed: 'openai_parser',
      errorCode: 'EMPTY_RESPONSE',
      error: 'OpenAI message content was empty.',
    };
  }

  const parsed = extractSafeJsonObject(contentText);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      ok: false,
      data: null,
      rawTextLength: contentText.length,
      parserUsed: 'openai_parser',
      errorCode: 'INVALID_JSON',
      error: 'OpenAI response did not contain a valid JSON object.',
    };
  }

  const obj = parsed as Record<string, unknown>;
  const validation = validateAiContentPayload(contentType, obj);
  if (!validation.valid) {
    return {
      ok: false,
      data: obj,
      rawTextLength: contentText.length,
      parserUsed: 'openai_parser',
      errorCode: 'VALIDATION_FAILED',
      error: `OpenAI JSON failed validation: ${validation.errors[0]}`,
      validationErrors: validation.errors,
    };
  }

  return {
    ok: true,
    data: obj,
    rawTextLength: contentText.length,
    parserUsed: 'openai_parser',
  };
}
