# Firestore Database Schema

## Collections

### `users`
- `uid` (string) - Firebase Auth UID (Document ID)
- `name` (string) - Full Name
- `email` (string) - Email address
- `role` (string) - "Admin", "Moderator", "Staff", "User"
- `department` (string) - Optional department association
- `createdAt` (timestamp)
- `updatedAt` (timestamp)

### `complaints`
- `complaintId` (string) - e.g., CMP-2026-0123 (Document ID)
- `title` (string) - Issue summary
- `description` (string) - Detailed description
- `category` (string) - e.g., Academic, Infrastructure
- `priority` (string) - Low, Medium, High, Urgent
- `status` (string) - Pending, Under Review, In Progress, Resolved, Rejected
- `departmentId` (string) - Reference to `departments` collection
- `submittedBy` (string) - Reference to `users` collection UID
- `assignedTo` (string) - Reference to `users` collection UID (Staff member)
- `isAnonymous` (boolean)
- `upvotes` (number) - Total votes
- `createdAt` (timestamp)
- `updatedAt` (timestamp)

### `complaintVotes`
- `voteId` (string) - Document ID
- `complaintId` (string) - Reference to `complaints` collection
- `userId` (string) - Reference to `users` collection UID
- `votedAt` (timestamp)

### `complaintTimeline`
- `eventId` (string) - Document ID
- `complaintId` (string) - Reference to `complaints` collection
- `title` (string) - Short event title
- `description` (string) - Event details
- `authorId` (string) - Reference to `users` collection UID
- `createdAt` (timestamp)

### `complaintAttachments`
- `attachmentId` (string) - Document ID
- `complaintId` (string) - Reference to `complaints` collection
- `fileName` (string)
- `fileUrl` (string) - URL from Firebase Storage
- `uploadedBy` (string) - Reference to `users` collection UID
- `uploadedAt` (timestamp)

### `notifications`
- `notificationId` (string) - Document ID
- `userId` (string) - Reference to `users` collection UID
- `title` (string)
- `message` (string)
- `type` (string) - e.g., "update", "assignment", "alert"
- `isRead` (boolean)
- `relatedComplaintId` (string) - Optional reference to a complaint
- `createdAt` (timestamp)

### `departments`
- `departmentId` (string) - Document ID
- `name` (string) - e.g., "IT Support", "Estate Office"
- `headId` (string) - Reference to `users` collection UID (Moderator)
- `createdAt` (timestamp)

### `activityLogs`
- `logId` (string) - Document ID
- `userId` (string) - Reference to `users` collection UID
- `action` (string) - Action description
- `targetId` (string) - Reference to the document modified
- `timestamp` (timestamp)
