# Activity 7: Data Storage Architecture

## 1. Types of Data

The Smart Team Task Manager uses three main types of data:

- **Primary Data:** Users, tasks, task descriptions, deadlines, and task status.
- **Cache Data:** Frequently accessed task lists and temporary session information.
- **Variable Data:** Application logs and activity records.

## 2. Storage Technologies

| Data Type | Proposed Technology | Reason |
|---|---|---|
| Primary Data | PostgreSQL | Stores structured data and supports relationships between users and tasks. |
| Cache Data | Redis | Provides fast access to frequently requested information. |
| Variable Data | MongoDB | Can store flexible documents such as application activity records. |

## 3. Data Relationships

- One user can be assigned multiple tasks.
- Each task can be assigned to a user.
- Task records contain a title, description, status, deadline, and assigned user ID.

## 4. Data Integrity and Security

- Use primary keys to uniquely identify records.
- Use foreign keys to connect tasks to users.
- Validate data before storing it.
- Restrict database access to authorized application components.
- Back up important data regularly.

## 5. Conclusion

PostgreSQL is the proposed primary database because the application contains structured data and relationships. Redis can improve performance through caching, while MongoDB can store flexible activity records.

These technologies are proposed as part of the architecture design and are not yet integrated into the current application.
