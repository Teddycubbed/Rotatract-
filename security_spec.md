# Security Specification: Rotaract Club of Nanganallur Elite

This document details the security model, invariants, and access control guidelines for our Firestore database, following the Zero-Trust security model.

## 1. Data Invariants
- **Members**: Anyone can read the members list. Only authenticated admins (checked via presence in `/admins/{uid}`) can create, update, or delete member records.
- **Projects**: Anyone can read projects. Only authenticated admins can create, update, or delete project records.
- **Events**: Anyone can read events. Only authenticated admins can create, update, or delete event records.
- **Gallery**: Anyone can read gallery photos and albums. Only authenticated admins can create, update, or delete gallery records.
- **Achievements**: Anyone can read club achievements. Only authenticated admins can create, update, or delete achievement records.
- **Messages**: Anyone can create contact messages. Only authenticated admins can read, update, or delete contact messages.
- **Admins**: This collection acts as the role-based source of truth. Users CANNOT modify their admin status. Only existing admins (or the bootstrapped admin `ssivanesh544@gmail.com`) can manage admin documents.

---

## 2. The "Dirty Dozen" Payloads (Denial Scenarios)

The following payload attempts must be strictly denied by Firestore Security Rules:

1. **Self-Promotion to Admin (Identity Spoofing)**
   - *Attack*: A regular signed-in user writes a document to `/admins/{uid}` setting themselves as an admin.
   - *Result*: `PERMISSION_DENIED`

2. **Unauthenticated Project Deletion (Privilege Escalation)**
   - *Attack*: A guest user attempts to delete a project `/projects/p123`.
   - *Result*: `PERMISSION_DENIED`

3. **Ad-Hoc Member Shadow Fields (Value Poisoning)**
   - *Attack*: An admin or malicious actor attempts to add a member with an undefined "ghost" property `isVerifiedUserBySystem: true`.
   - *Result*: `PERMISSION_DENIED`

4. **Malicious ID Injection (Resource Poisoning)**
   - *Attack*: An attacker tries to create an event with a 2KB long ID string containing system command symbols.
   - *Result*: `PERMISSION_DENIED` (controlled by `isValidId`)

5. **Blanket Message Read (PII Data Leak)**
   - *Attack*: An authenticated regular user attempts to read all submissions in `/messages` (contact form details).
   - *Result*: `PERMISSION_DENIED` (only admins can list/read messages)

6. **Forged Message Timestamp (Temporal Integrity Violation)**
   - *Attack*: A user submits a message with a spoofed `createdAt` backdated by 1 year.
   - *Result*: `PERMISSION_DENIED` (must equal `request.time`)

7. **Malformed Event Date (Boundary Poisoning)**
   - *Attack*: Admin tries to create an event with a date string that doesn't fit standard formatting or has invalid character structures.
   - *Result*: `PERMISSION_DENIED`

8. **Unbounded List Injection (Resource Exhaustion)**
   - *Attack*: Injecting an enormous array of strings into a project description.
   - *Result*: `PERMISSION_DENIED` (size constraints enforced)

9. **Bypassing Member Name Validation (Integrity Defeat)**
   - *Attack*: Attempt to insert a member with an empty name or null fields.
   - *Result*: `PERMISSION_DENIED`

10. **State Shortcutting in Messages**
    - *Attack*: A guest submits a new message with `status: "replied"` instead of starting at `unread`.
    - *Result*: `PERMISSION_DENIED`

11. **Altering Immutable Project ID**
    - *Attack*: An update attempt changes a project's `id` field after creation.
    - *Result*: `PERMISSION_DENIED`

12. **Tampering with Event Registration Counters**
    - *Attack*: A non-admin user increments or alters `registeredCount` of an event directly.
    - *Result*: `PERMISSION_DENIED`

---

## 3. Security Rules Outline (Zero-Trust)
We will enforce:
- Reusable validators: `isValidId()`, `isSignedIn()`, `isAdmin()`.
- Entity validators for each schema: `isValidMember()`, `isValidProject()`, `isValidEvent()`, `isValidGalleryItem()`, `isValidAchievement()`, `isValidMessage()`.
- Strict field checks on update via `affectedKeys()`.
