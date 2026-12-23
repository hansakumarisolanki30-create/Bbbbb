# Security Specification & Payload-First Verification

## 1. Data Invariants
1. User profile documents (`/users/{userId}`) and PII documents (`/users/{userId}/private/{docId}`) can only be read or written by the authenticated verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`) or the bootstrapped admin.
2. Subcollections (`/users/{userId}/bookmarks/{articleId}` and `/users/{userId}/attempts/{attemptId}`) enforce the Master Gate checking `exists(/databases/$(database)/documents/users/$(userId))`, strict UID matching, strict key allowlists (`hasAll` + `hasOnly`), and server timestamps (`request.time`).
3. Daily current affairs archive (`/daily_digests/{digestDate}`) contains zero PII and is publicly readable for students, while writes (`create` / `update` / `delete`) are restricted strictly to verified admins (`isAdmin()`).
4. Contact feedback (`/feedback/{feedbackId}`) allows verified signed-in users to `create` with their own `uid` and bounded `message <= 1000` chars, while only admins can `get`, `list`, or `delete`.
5. No user can list `/users`, `/users/{userId}/private`, or `/feedback` unless `isAdmin()`.

## 2. Dirty Dozen Attack Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated write to `/users/attacker`: blocked by `isSignedIn()`.
2. Unverified email account writing to `/users/{uid}` (`email_verified: false`): blocked by `isVerifiedUser()`.
3. Identity spoofing creating `/users/victim` as `attacker`: blocked by `isOwner(userId)` + `uid == request.auth.uid`.
4. Ghost/shadow field injection `{ ...validProfile, isAdmin: true, role: 'superadmin' }`: blocked by `data.keys().hasOnly(...)` in `isValidUserProfile`.
5. Oversized ID poisoning on `{articleId}` (> 128 chars or special chars `../../admin`): blocked by `isValidId(articleId)`.
6. Oversized payload on `displayName` (> 80 chars) or `message` (> 1000 chars): blocked by `.size()` bounds.
7. Cross-user PII read on `/users/victim/private/info` by another authenticated student: blocked by `isOwner(userId)`.
8. Blanket list query on `/users` or `/feedback` by non-admin: blocked (`allow list: if isAdmin()`).
9. Orphaned bookmark write to `/users/{uid}/bookmarks/{id}` before `/users/{uid}` parent profile exists: blocked by `exists(...)` Master Gate.
10. Backdated or falsified `createdAt` timestamp on create or mutating `createdAt`/`uid` on update: blocked by `createdAt == request.time` and immutability check.
11. Non-admin trying to overwrite or delete `/daily_digests/2026-12-18`: blocked by `isAdmin()`.
12. Invalid `activePlanId` value (e.g., `"free_lifetime_hack"`) or negative quiz scores (`correct: 99, total: 5`): blocked by enum/range validation.
