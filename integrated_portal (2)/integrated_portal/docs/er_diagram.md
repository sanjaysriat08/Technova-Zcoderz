# Entity Relationship Diagram

```mermaid
erDiagram
    USERS {
        string uid PK
        string name
        string email
        string role
        string department
        timestamp createdAt
        timestamp updatedAt
    }

    COMPLAINTS {
        string complaintId PK
        string title
        string description
        string category
        string priority
        string status
        boolean isAnonymous
        number upvotes
        string departmentId FK
        string submittedBy FK
        string assignedTo FK
        timestamp createdAt
        timestamp updatedAt
    }

    COMPLAINT_VOTES {
        string voteId PK
        string complaintId FK
        string userId FK
        timestamp votedAt
    }

    COMPLAINT_TIMELINE {
        string eventId PK
        string complaintId FK
        string title
        string description
        string authorId FK
        timestamp createdAt
    }

    COMPLAINT_ATTACHMENTS {
        string attachmentId PK
        string complaintId FK
        string fileName
        string fileUrl
        string uploadedBy FK
        timestamp uploadedAt
    }

    NOTIFICATIONS {
        string notificationId PK
        string userId FK
        string title
        string message
        string type
        boolean isRead
        string relatedComplaintId FK
        timestamp createdAt
    }

    DEPARTMENTS {
        string departmentId PK
        string name
        string headId FK
        timestamp createdAt
    }

    ACTIVITY_LOGS {
        string logId PK
        string userId FK
        string action
        string targetId
        timestamp timestamp
    }

    USERS ||--o{ COMPLAINTS : "submits"
    USERS ||--o{ COMPLAINTS : "is assigned to"
    USERS ||--o{ COMPLAINT_VOTES : "casts"
    COMPLAINTS ||--o{ COMPLAINT_VOTES : "receives"
    COMPLAINTS ||--o{ COMPLAINT_TIMELINE : "has"
    USERS ||--o{ COMPLAINT_TIMELINE : "authors"
    COMPLAINTS ||--o{ COMPLAINT_ATTACHMENTS : "has"
    USERS ||--o{ COMPLAINT_ATTACHMENTS : "uploads"
    USERS ||--o{ NOTIFICATIONS : "receives"
    DEPARTMENTS ||--o{ COMPLAINTS : "handles"
    USERS ||--o{ DEPARTMENTS : "heads"
    USERS ||--o{ ACTIVITY_LOGS : "generates"
```
