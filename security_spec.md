# Security Specification — CS Exit Prep (Firestore)

## 1. Data Invariants
1. Every student profile (`/students/{uid}`) is strictly keyed by the verified Firebase Auth UID (`request.auth.uid`), contains PII (`email`, `name`), and is readable only by the owning student or the verified app owner (`isAdmin()`).
2. Registration requires a valid authorized school code verified server-side in Firestore rules (never displayed in the UI) and atomically creates a matching PII-free uniqueness lock at `/studentIndex/{indexId}` so two accounts cannot claim the same student ID.
3. Students cannot self-assign `role: 'admin'`, modify immutable identity fields (`uid`, `studentId`, `studentKey`, `indexId`, `schoolCode`, `email`, `role`, `createdAt`), or alter another student's profile.
4. Every exam or practice study attempt (`/attempts/{attemptId}`) must match the authenticated student's existing profile (`studentId`, `studentKey`, `schoolCode`), use `request.time` for `completedAt`, and cannot be updated or deleted by students (preserving owner audit visibility).
5. `allow list` rules strictly enforce `isAdmin()` on `/students`, deny all listing on `/studentIndex` and `/admins`, and restrict `/attempts` queries to `isAdmin() || resource.data.uid == request.auth.uid`.
6. Every `allow update` validates the full entity blueprint and uses explicit `affectedKeys().hasOnly([...])` allowlists.

## 2. The "Dirty Dozen" Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unverified email admin spoof**: User with `email: "maleda597@gmail.com"` and `email_verified: false` reads `/students`.
2. **Wrong school code registration**: Verified student writes `/students/{uid}` with `schoolCode: "OTHER"`.
3. **Self-assigned admin role**: Student creates `/students/{uid}` with `role: "admin"`.
4. **Orphaned student registration without index lock**: Student creates `/students/{uid}` without atomically creating `/studentIndex/{indexId}`.
5. **Cross-user profile read (PII leak)**: Student A executes `get` on `/students/{studentBUid}`.
6. **Student listing all profiles**: Student A executes `list` on `/students`.
7. **Shadow ghost field injection**: Student creates or updates `/students/{uid}` with extra field `isVerified: true`.
8. **Immutable ID tamper**: Student updates `/students/{uid}` changing `studentId` from `"0083/23"` to `"0001/23"`.
9. **Client timestamp forgery**: Student creates `/attempts/{id}` with `completedAt` set to a past client date instead of `request.time`.
10. **Score identity spoofing**: Student A creates `/attempts/{id}` with `uid: studentBUid` or `studentId: "9999/23"`.
11. **Attempt score tampering / deletion**: Student A attempts `update` or `delete` on their own `/attempts/{id}` record.
12. **Resource poisoning / invalid path ID**: Student creates `/attempts/{longOrInvalidId}` with a 200-char ID or `breakdown` list containing > 10 items.
