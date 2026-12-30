# Activity 6: Software Security

## 1. User Roles

The system has three user roles:

- **Admin:** Manages users and has full system permissions.
- **Manager:** Creates, assigns, updates, and deletes team tasks.
- **Member:** Views assigned tasks and updates their own task status.

## 2. Sensitive Endpoints

The following endpoints require access control:

| Endpoint | Required Role |
|---|---|
| GET /users | Admin |
| GET /users/1 | Admin |
| POST /tasks | Manager |
| PUT /tasks/1 | Manager or assigned Member |
| DELETE /tasks/1 | Manager or Admin |

## 3. Security Risks and Mitigations

| Security Risk | Mitigation |
|---|---|
| Unauthorized access | Require authentication and role-based authorization. |
| Weak passwords | Enforce strong passwords and securely hash them. |
| SQL injection | Use parameterized queries. |
| Exposure of sensitive data | Return only necessary data and protect private information. |
| Unvalidated input | Validate and sanitize incoming data. |

## 4. Security Principles

- Apply the principle of least privilege.
- Validate all incoming requests.
- Protect sensitive information.
- Record important security-related events.
