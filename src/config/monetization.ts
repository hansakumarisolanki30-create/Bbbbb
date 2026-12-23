export const FREE_LAUNCH_MODE = false;

export const ADSENSE_CLIENT_ID =
  (import.meta.env?.VITE_ADSENSE_CLIENT_ID as string | undefined)?.trim() ||
  'ca-pub-3582149933269482';

export const ADSENSE_SLOT_FEED =
  (import.meta.env?.VITE_ADSENSE_SLOT_FEED as string | undefined)?.trim() || '';

export const ADSENSE_SLOT_SIDEBAR =
  (import.meta.env?.VITE_ADSENSE_SLOT_SIDEBAR as string | undefined)?.trim() || '';
