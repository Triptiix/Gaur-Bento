# Security Specification: Gaur Bento Pre-Launch Investor Portal

## 1. Data Invariants
- **Lead Access Control Isolation**: A lead's personal identifiable information (PII) like email and phone is sensitive. Writing is open to the public via strict schema verification, but reading, updating, and deleting leads is restricted exclusively to authenticated real estate brokers (admins).
- **Bootstrapped Administrator**: The user `priyanshukumar10331@gmail.com` is bootstrapped as the super administrator with immediate master control.
- **Idempotency & Type Safety**: All document updates are restricted to authorized fields and cannot alter immutable fields like `createdAt` or `id`.

## 2. The "Dirty Dozen" Malicious Payloads
These payloads represent attempts to bypass security, all of which will return `PERMISSION_DENIED`:
1. **Unauthenticated Read Request**: Attempt to list all lead documents without logging in.
2. **Anonymous Lead Deletion**: Attempting to delete a lead document without broker credentials.
3. **Privilege Escalation via User Profile Creation**: Creating an admin entry inside the `/admins/` path.
4. **Incorrect Schema Structure**: Creating a lead with missing fields like `phone` or `email`.
5. **Junk ID Parameter Injection**: Using an extremely large document ID containing malicious escape codes.
6. **Self-Promotion to Admin**: Modifying custom attributes to mark oneself as a broker in real time.
7. **Type-Safety Violation**: Passing a boolean instead of a string for the `budget` range.
8. **Shadow Field Injection**: Inserting a hidden attribute `"isApprovedBroker": true` inside a standard Lead document.
9. **Tampering with Immutable Creation Fields**: Modifying the `createdAt` timestamp of a lead after initial submission.
10. **State Skipping / Overrides**: An unauthenticated user changing a lead's status directly to `Closed Sold`.
11. **Value Poisoning**: Updating the `remarks` field with an extremely large string to crash storage indexes.
12. **Malicious Enum Insertion**: Sending an invalid `purpose` value key (e.g., `"developer_bypass"`).

## 3. Recommended Security Rules Definition
The security rules will enforce:
- Public creation with strict schema constraints to prevent shadow attributes.
- Admin protection using Google Email checks and Admin Collection lookups for reading and administration.
