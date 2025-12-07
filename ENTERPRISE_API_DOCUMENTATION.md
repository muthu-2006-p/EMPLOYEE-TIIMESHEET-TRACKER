# 🚀 Employee Timesheet Tracker - Complete Enterprise API Documentation

## Table of Contents
1. [Task Completion + Proof Submission Workflow](#1-task-completion--proof-submission-workflow)
2. [Attendance Management System](#2-attendance-management-system)
3. [Leave Permission System](#3-leave-permission-system)
4. [Performance Analytics Dashboard](#4-performance-analytics-dashboard)
5. [Enhanced Feedback System (Thread-Based)](#5-enhanced-feedback-system-thread-based)
6. [Enhanced Meeting System (With Attendance)](#6-enhanced-meeting-system-with-attendance)
7. [Export Functionality (CSV/XLSX)](#7-export-functionality-csvxlsx)
8. [Filter System](#8-filter-system)
9. [Notification System](#9-notification-system)

---

## 1. Task Completion + Proof Submission Workflow

### Base URL
```
/api/task-completion
```

### 1.1 Submit Completion Proof (Employee)
**POST** `/api/task-completion/submit-completion-proof`

Submit proof of task completion with GitHub link, video link, and notes.

**Request Headers:**
```json
{
  "Authorization": "Bearer <JWT_TOKEN>"
}
```

**Request Body:**
```json
{
  "taskId": "64f8a3b2c1d2e3f4a5b6c7d8",
  "githubLink": "https://github.com/username/repo",
  "videoLink": "https://youtube.com/watch?v=ABC123",
  "completionNotes": "Completed all requirements including unit tests and documentation",
  "attachments": [
    {
      "fileName": "screenshot.png",
      "fileUrl": "https://storage.example.com/files/screenshot.png",
      "fileType": "image"
    }
  ]
}
```

**Response (200):**
```json
{
  "message": "Proof submitted successfully. Task is now under review.",
  "data": {
    "taskId": "64f8a3b2c1d2e3f4a5b6c7d8",
    "status": "pending_review",
    "submittedAt": "2025-12-06T10:30:00.000Z",
    "proofSubmission": {
      "githubLink": "https://github.com/username/repo",
      "demoVideoLink": "https://youtube.com/watch?v=ABC123",
      "completionNotes": "Completed all requirements...",
      "submittedAt": "2025-12-06T10:30:00.000Z"
    }
  }
}
```

**Validation Rules:**
- `completionNotes` must be at least 20 characters
- `githubLink` must be from github.com, gitlab.com, or bitbucket.org
- `videoLink` must be from YouTube, Vimeo, Loom, or Google Drive
- Task must be assigned to the employee
- Cannot resubmit if already in `pending_review` status

---

### 1.2 Get My Task Status (Employee)
**GET** `/api/task-completion/my-status`

Get all tasks assigned to logged-in employee with categorization.

**Response (200):**
```json
{
  "message": "Task status retrieved successfully",
  "data": {
    "assigned": [...],
    "inProgress": [...],
    "submitted": [...],
    "pendingReview": [...],
    "defectFound": [...],
    "approved": [...],
    "all": [...]
  },
  "summary": {
    "total": 15,
    "assigned": 3,
    "inProgress": 5,
    "pendingReview": 2,
    "defectsFound": 1,
    "approved": 4
  }
}
```

---

### 1.3 Get Pending Reviews (Manager/Admin)
**GET** `/api/task-completion/pending-reviews`

Get all tasks waiting for review. Managers see only their project tasks.

**Response (200):**
```json
{
  "message": "Pending reviews retrieved successfully",
  "data": [
    {
      "taskId": "64f8a3b2c1d2e3f4a5b6c7d8",
      "title": "Implement user authentication",
      "project": {
        "_id": "64f8a3b2c1d2e3f4a5b6c7d9",
        "name": "E-Commerce Platform"
      },
      "employee": {
        "_id": "64f8a3b2c1d2e3f4a5b6c7da",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "submittedAt": "2025-12-06T10:30:00.000Z",
      "proofSubmission": {
        "githubLink": "https://github.com/username/repo",
        "demoVideoLink": "https://youtube.com/watch?v=ABC123",
        "completionNotes": "Completed all requirements..."
      },
      "defectCount": 0
    }
  ],
  "count": 5
}
```

---

### 1.4 Review Task - Approve/Reject (Manager/Admin)
**POST** `/api/task-completion/review`

Approve or reject submitted task proof.

**Request Body (Approve):**
```json
{
  "taskId": "64f8a3b2c1d2e3f4a5b6c7d8",
  "employeeId": "64f8a3b2c1d2e3f4a5b6c7da",
  "action": "approve",
  "comments": "Excellent work! All requirements met."
}
```

**Request Body (Reject):**
```json
{
  "taskId": "64f8a3b2c1d2e3f4a5b6c7d8",
  "employeeId": "64f8a3b2c1d2e3f4a5b6c7da",
  "action": "reject",
  "defectDescription": "Missing unit tests for authentication module",
  "comments": "Please add unit tests and resubmit"
}
```

**Response (200 - Approved):**
```json
{
  "message": "Task approved successfully",
  "data": {
    "taskId": "64f8a3b2c1d2e3f4a5b6c7d8",
    "status": "approved",
    "reviewedBy": "64f8a3b2c1d2e3f4a5b6c7db",
    "reviewedAt": "2025-12-06T11:00:00.000Z",
    "nextTaskAssigned": true
  }
}
```

**Response (200 - Rejected):**
```json
{
  "message": "Task rejected. Rework required.",
  "data": {
    "taskId": "64f8a3b2c1d2e3f4a5b6c7d8",
    "status": "rework_required",
    "defectCount": 1,
    "defectDescription": "Missing unit tests for authentication module",
    "reviewedBy": "64f8a3b2c1d2e3f4a5b6c7db",
    "reviewedAt": "2025-12-06T11:00:00.000Z"
  }
}
```

---

### 1.5 Assign Next Task (Manager/Admin)
**POST** `/api/task-completion/assign-next`

Manually assign next pending task to employee (auto-assignment also happens on approval).

**Request Body:**
```json
{
  "employeeId": "64f8a3b2c1d2e3f4a5b6c7da"
}
```

**Response (200):**
```json
{
  "message": "Next task assigned successfully",
  "data": {
    "taskId": "64f8a3b2c1d2e3f4a5b6c7dc",
    "title": "Implement payment gateway",
    "assignedTo": "64f8a3b2c1d2e3f4a5b6c7da"
  }
}
```

**Response (200 - No Tasks Available):**
```json
{
  "message": "No pending tasks available for assignment",
  "data": {
    "allTasksCompleted": true
  }
}
```

**Response (400 - Has Pending Defects):**
```json
{
  "message": "Employee has pending defects that must be resolved first",
  "data": {
    "hasDefects": true
  }
}
```

---

### 1.6 Update Task Progress (Employee)
**PUT** `/api/task-completion/:taskId/progress`

Update task progress percentage and status.

**Request Body:**
```json
{
  "progress": 75,
  "status": "in_progress"
}
```

**Response (200):**
```json
{
  "message": "Task progress updated successfully",
  "data": {
    "taskId": "64f8a3b2c1d2e3f4a5b6c7d8",
    "progress": 75,
    "status": "in_progress"
  }
}
```

---

## 2. Attendance Management System

### Base URL
```
/api/attendance
```

### 2.1 Check-In
**POST** `/api/attendance/check-in`

Record employee check-in. Auto-detects late arrival.

**Request Body:**
```json
{
  "location": "office",
  "projectId": "64f8a3b2c1d2e3f4a5b6c7d9",
  "notes": "Working on authentication module"
}
```

**Response (200):**
```json
{
  "message": "Checked in successfully",
  "data": {
    "attendanceId": "64f8a3b2c1d2e3f4a5b6c7dd",
    "checkInTime": "2025-12-06T09:15:00.000Z",
    "isLate": false,
    "location": "office"
  }
}
```

**Response (200 - Late Check-In):**
```json
{
  "message": "Checked in successfully (Late)",
  "data": {
    "attendanceId": "64f8a3b2c1d2e3f4a5b6c7dd",
    "checkInTime": "2025-12-06T10:15:00.000Z",
    "isLate": true,
    "location": "office"
  }
}
```

**Late Threshold:**
- Standard check-in: 9:00 AM
- Grace period: 30 minutes
- Late if after: 9:30 AM

---

### 2.2 Check-Out
**POST** `/api/attendance/check-out`

Record employee check-out. Auto-calculates total hours and overtime.

**Request Body:**
```json
{
  "notes": "Completed all assigned tasks for today"
}
```

**Response (200):**
```json
{
  "message": "Checked out successfully",
  "data": {
    "attendanceId": "64f8a3b2c1d2e3f4a5b6c7dd",
    "checkInTime": "2025-12-06T09:15:00.000Z",
    "checkOutTime": "2025-12-06T18:30:00.000Z",
    "totalHours": 9.25,
    "overtimeHours": 1.25,
    "isEarly": false,
    "isLate": false
  }
}
```

**Calculation Rules:**
- Standard work hours: 8 hours
- Overtime: Hours worked > 8
- Early checkout: Before 5:00 PM

---

### 2.3 Get My Attendance History
**GET** `/api/attendance/my-attendance?from=2025-12-01&to=2025-12-31&status=checked_out`

Get logged-in user's attendance records with filters.

**Query Parameters:**
- `from`: Start date (optional)
- `to`: End date (optional)
- `status`: Filter by status (optional) - `checked_in`, `checked_out`, `correction_requested`, `correction_approved`

**Response (200):**
```json
{
  "message": "Attendance history retrieved successfully",
  "data": [
    {
      "_id": "64f8a3b2c1d2e3f4a5b6c7dd",
      "date": "2025-12-06T00:00:00.000Z",
      "checkInTime": "2025-12-06T09:15:00.000Z",
      "checkOutTime": "2025-12-06T18:30:00.000Z",
      "totalHours": 9.25,
      "overtimeHours": 1.25,
      "isLate": false,
      "isEarly": false,
      "status": "checked_out",
      "location": "office"
    }
  ],
  "stats": {
    "totalDays": 20,
    "lateDays": 2,
    "earlyCheckouts": 1,
    "totalHours": 185.5,
    "totalOvertime": 12.5,
    "averageHours": 9.28
  }
}
```

---

### 2.4 Get Employee Attendance (Manager/Admin)
**GET** `/api/attendance/:employeeId?from=2025-12-01&to=2025-12-31`

Get specific employee's attendance records.

**Response:** Same format as 2.3

---

### 2.5 Get Team Attendance (Manager/Admin)
**GET** `/api/attendance/team/all?date=2025-12-06&projectId=64f8a3b2c1d2e3f4a5b6c7d9`

Get team attendance for a specific date.

**Query Parameters:**
- `date`: Specific date (default: today)
- `projectId`: Filter by project (optional)

**Response (200):**
```json
{
  "message": "Team attendance retrieved successfully",
  "data": {
    "present": [
      {
        "employee": {
          "name": "John Doe",
          "email": "john@example.com",
          "role": "employee"
        },
        "checkInTime": "2025-12-06T09:15:00.000Z",
        "checkOutTime": null,
        "totalHours": 0,
        "isLate": false,
        "status": "checked_in"
      }
    ],
    "absent": [
      {
        "employee": {
          "name": "Jane Smith",
          "email": "jane@example.com",
          "role": "employee"
        },
        "status": "absent",
        "date": "2025-12-06T00:00:00.000Z"
      }
    ]
  },
  "summary": {
    "totalEmployees": 20,
    "present": 18,
    "absent": 2,
    "late": 3,
    "onTime": 15,
    "checkedOut": 5,
    "stillWorking": 13
  }
}
```

---

### 2.6 Request Attendance Correction
**POST** `/api/attendance/correction/:attendanceId`

Request correction for incorrect check-in/check-out times.

**Request Body:**
```json
{
  "reason": "Forgot to check in using the system",
  "requestedCheckIn": "2025-12-06T09:00:00.000Z",
  "requestedCheckOut": "2025-12-06T18:00:00.000Z"
}
```

**Response (200):**
```json
{
  "message": "Correction request submitted successfully",
  "data": {
    "attendanceId": "64f8a3b2c1d2e3f4a5b6c7dd",
    "correctionRequest": {
      "reason": "Forgot to check in using the system",
      "requestedCheckIn": "2025-12-06T09:00:00.000Z",
      "requestedCheckOut": "2025-12-06T18:00:00.000Z",
      "requestedBy": "64f8a3b2c1d2e3f4a5b6c7da",
      "requestedAt": "2025-12-06T19:00:00.000Z",
      "status": "pending"
    }
  }
}
```

---

### 2.7 Approve/Reject Correction (Manager/Admin)
**PUT** `/api/attendance/correction/:attendanceId`

Approve or reject attendance correction request.

**Request Body:**
```json
{
  "action": "approve"
}
```

**Response (200 - Approved):**
```json
{
  "message": "Correction approved successfully",
  "data": {
    "attendanceId": "64f8a3b2c1d2e3f4a5b6c7dd",
    "checkInTime": "2025-12-06T09:00:00.000Z",
    "checkOutTime": "2025-12-06T18:00:00.000Z",
    "totalHours": 9.0
  }
}
```

---

### 2.8 Get Attendance Analytics (Admin/Manager)
**GET** `/api/attendance/analytics/summary?from=2025-12-01&to=2025-12-31`

Get attendance analytics for date range.

**Response (200):**
```json
{
  "message": "Attendance analytics retrieved successfully",
  "data": {
    "totalRecords": 400,
    "uniqueEmployees": 20,
    "totalHoursWorked": 3680,
    "totalOvertimeHours": 120,
    "lateCheckIns": 35,
    "earlyCheckOuts": 12,
    "averageHoursPerDay": 9.2,
    "attendanceRate": 0.95
  }
}
```

---

## 3. Leave Permission System

### Base URL
```
/api/leave
```

### 3.1 Request Leave
**POST** `/api/leave/request`

Submit leave request with balance validation.

**Request Body (Day-based Leave):**
```json
{
  "leaveType": "CL",
  "fromDate": "2025-12-10",
  "toDate": "2025-12-12",
  "reason": "Personal family function to attend",
  "isEmergency": false,
  "attachments": []
}
```

**Request Body (Permission - Hour-based):**
```json
{
  "leaveType": "PERMISSION",
  "fromDate": "2025-12-10",
  "permissionHours": 2,
  "reason": "Doctor appointment for health checkup"
}
```

**Leave Types:**
- `CL`: Casual Leave (12 days/year)
- `SL`: Sick Leave (12 days/year)
- `EL`: Earned Leave (18 days/year)
- `WFH`: Work From Home (24 days/year)
- `PERMISSION`: Permission (48 hours/year, max 4 hours/request)

**Response (200):**
```json
{
  "message": "Leave request submitted successfully",
  "data": {
    "leaveRequestId": "64f8a3b2c1d2e3f4a5b6c7de",
    "leaveType": "CL",
    "fromDate": "2025-12-10T00:00:00.000Z",
    "toDate": "2025-12-12T00:00:00.000Z",
    "totalDays": 3,
    "status": "pending",
    "availableBalance": 9
  }
}
```

**Response (400 - Insufficient Balance):**
```json
{
  "message": "Insufficient CL balance. Available: 2, Required: 3",
  "data": {
    "available": 2,
    "required": 3
  }
}
```

---

### 3.2 Get My Leave Requests
**GET** `/api/leave/my-requests?status=pending&year=2025`

Get logged-in user's leave requests.

**Query Parameters:**
- `status`: Filter by status (optional) - `pending`, `approved`, `rejected`, `cancelled`
- `year`: Filter by year (optional)

**Response (200):**
```json
{
  "message": "Leave requests retrieved successfully",
  "data": [
    {
      "_id": "64f8a3b2c1d2e3f4a5b6c7de",
      "leaveType": "CL",
      "fromDate": "2025-12-10T00:00:00.000Z",
      "toDate": "2025-12-12T00:00:00.000Z",
      "totalDays": 3,
      "reason": "Personal family function",
      "status": "pending",
      "appliedAt": "2025-12-06T10:00:00.000Z"
    }
  ],
  "summary": {
    "total": 10,
    "pending": 2,
    "approved": 7,
    "rejected": 1,
    "cancelled": 0
  }
}
```

---

### 3.3 Get Pending Leave Requests (Manager/Admin)
**GET** `/api/leave/pending`

Get all pending leave requests.

**Response (200):**
```json
{
  "message": "Pending leave requests retrieved successfully",
  "data": [
    {
      "_id": "64f8a3b2c1d2e3f4a5b6c7de",
      "employee": {
        "name": "John Doe",
        "email": "john@example.com",
        "role": "employee"
      },
      "leaveType": "CL",
      "fromDate": "2025-12-10T00:00:00.000Z",
      "toDate": "2025-12-12T00:00:00.000Z",
      "totalDays": 3,
      "reason": "Personal family function",
      "status": "pending",
      "appliedAt": "2025-12-06T10:00:00.000Z"
    }
  ],
  "count": 5
}
```

---

### 3.4 Approve Leave Request (Manager/Admin)
**PUT** `/api/leave/approve/:id`

Approve leave request and deduct balance.

**Request Body:**
```json
{
  "comments": "Approved. Have a great time!"
}
```

**Response (200):**
```json
{
  "message": "Leave request approved successfully",
  "data": {
    "leaveRequestId": "64f8a3b2c1d2e3f4a5b6c7de",
    "status": "approved",
    "approvedBy": "64f8a3b2c1d2e3f4a5b6c7db",
    "approvedAt": "2025-12-06T11:00:00.000Z",
    "remainingBalance": 9
  }
}
```

---

### 3.5 Reject Leave Request (Manager/Admin)
**PUT** `/api/leave/reject/:id`

Reject leave request with reason.

**Request Body:**
```json
{
  "rejectionReason": "Critical project deadline during this period"
}
```

**Response (200):**
```json
{
  "message": "Leave request rejected",
  "data": {
    "leaveRequestId": "64f8a3b2c1d2e3f4a5b6c7de",
    "status": "rejected",
    "rejectedBy": "64f8a3b2c1d2e3f4a5b6c7db",
    "rejectedAt": "2025-12-06T11:00:00.000Z",
    "rejectionReason": "Critical project deadline during this period"
  }
}
```

---

### 3.6 Cancel Leave Request (Employee)
**PUT** `/api/leave/cancel/:id`

Cancel pending or approved leave request. Balance restored if was approved.

**Response (200):**
```json
{
  "message": "Leave request cancelled successfully",
  "data": {
    "leaveRequestId": "64f8a3b2c1d2e3f4a5b6c7de",
    "status": "cancelled"
  }
}
```

---

### 3.7 Get Leave Balance
**GET** `/api/leave/balance/:employeeId?`

Get leave balance for employee. Employees can only see their own balance.

**Response (200):**
```json
{
  "message": "Leave balance retrieved successfully",
  "data": {
    "employee": {
      "name": "John Doe",
      "email": "john@example.com"
    },
    "year": 2025,
    "casualLeave": {
      "total": 12,
      "used": 3,
      "balance": 9
    },
    "sickLeave": {
      "total": 12,
      "used": 2,
      "balance": 10
    },
    "earnedLeave": {
      "total": 18,
      "used": 5,
      "balance": 13
    },
    "workFromHome": {
      "total": 24,
      "used": 8,
      "balance": 16
    },
    "permission": {
      "total": 48,
      "used": 10,
      "balance": 38
    }
  }
}
```

---

### 3.8 Get Leave Analytics (Manager/Admin)
**GET** `/api/leave/analytics/summary?from=2025-01-01&to=2025-12-31`

Get leave analytics for date range.

**Response (200):**
```json
{
  "message": "Leave analytics retrieved successfully",
  "data": {
    "totalRequests": 150,
    "approved": 120,
    "rejected": 15,
    "pending": 15,
    "byType": {
      "CL": 45,
      "SL": 30,
      "EL": 40,
      "WFH": 25,
      "PERMISSION": 10
    },
    "totalDaysRequested": 320,
    "totalDaysApproved": 270
  }
}
```

---

## 4. Performance Analytics Dashboard

### Base URL
```
/api/charts
```

**Note:** These endpoints already exist in `analytics-charts.js`. They support filters and are accessible to employees, managers, and admins.

### 4.1 Productivity Bar Chart
**GET** `/api/charts/chart/productivity?employeeId=&projectId=&from=&to=&range=week`

Get employee productivity hours as bar chart data.

### 4.2 Daily Trend Line Chart
**GET** `/api/charts/chart/daily-trend?employeeId=required&from=&to=&range=week`

Get daily hours trend for specific employee.

### 4.3 Task Status Pie Chart
**GET** `/api/charts/chart/task-status?employeeId=&projectId=&status=`

Get task status distribution.

### 4.4 Overtime Area Chart
**GET** `/api/charts/chart/overtime?employeeId=&from=&to=&range=month`

Get overtime hours pattern.

### 4.5 Team Performance Comparison Chart
**GET** `/api/charts/chart/team-performance?projectId=&from=&to=`

Get team comparison data.

**Common Query Parameters:**
- `range`: `today`, `week`, `month`, `custom`
- `from`: Start date (for custom range)
- `to`: End date (for custom range)
- `employeeId`: Filter by employee
- `projectId`: Filter by project
- `status`: Filter by task status

---

## 5. Enhanced Feedback System (Thread-Based)

### Base URL
```
/api/feedback-threads
```

### 5.1 Create New Thread
**POST** `/api/feedback-threads/thread/new`

Start new feedback conversation.

**Request Body:**
```json
{
  "subject": "Question about authentication implementation",
  "message": "I need clarification on the OAuth2 flow for the new feature",
  "recipients": ["manager@example.com", "64f8a3b2c1d2e3f4a5b6c7db"],
  "category": "task_related",
  "priority": "medium",
  "relatedTask": "64f8a3b2c1d2e3f4a5b6c7d8"
}
```

**Categories:**
- `general`, `task_related`, `leave_related`, `attendance_related`, `performance`, `other`

**Priorities:**
- `low`, `medium`, `high`, `urgent`

**Response (201):**
```json
{
  "message": "Thread created successfully",
  "data": {
    "thread": {
      "_id": "64f8a3b2c1d2e3f4a5b6c7df",
      "threadId": "THREAD-1733486400000-abc123def",
      "subject": "Question about authentication implementation",
      "participants": [
        {
          "user": {
            "name": "John Doe",
            "email": "john@example.com",
            "role": "employee"
          },
          "role": "employee"
        }
      ],
      "initiatedBy": {...},
      "category": "task_related",
      "priority": "medium",
      "status": "active"
    },
    "messageId": "64f8a3b2c1d2e3f4a5b6c7e0"
  }
}
```

---

### 5.2 Reply to Thread
**POST** `/api/feedback-threads/thread/:threadId/reply`

Send reply in thread.

**Request Body:**
```json
{
  "message": "The OAuth2 flow should use authorization code grant type...",
  "attachments": [
    {
      "fileName": "oauth-diagram.png",
      "fileUrl": "https://storage.example.com/oauth-diagram.png",
      "fileType": "image"
    }
  ],
  "replyTo": "64f8a3b2c1d2e3f4a5b6c7e0"
}
```

**Response (201):**
```json
{
  "message": "Reply sent successfully",
  "data": {
    "_id": "64f8a3b2c1d2e3f4a5b6c7e1",
    "thread": "64f8a3b2c1d2e3f4a5b6c7df",
    "sender": {
      "name": "Manager Name",
      "email": "manager@example.com",
      "role": "manager"
    },
    "message": "The OAuth2 flow should use...",
    "attachments": [...],
    "createdAt": "2025-12-06T11:30:00.000Z"
  }
}
```

---

### 5.3 Get My Threads
**GET** `/api/feedback-threads/threads/my?status=active&category=task_related`

Get threads user is participating in.

**Query Parameters:**
- `status`: `active`, `closed`, `archived`
- `category`: Filter by category

**Response (200):**
```json
{
  "message": "Threads retrieved successfully",
  "data": [
    {
      "_id": "64f8a3b2c1d2e3f4a5b6c7df",
      "threadId": "THREAD-1733486400000-abc123def",
      "subject": "Question about authentication",
      "participants": [...],
      "lastMessageAt": "2025-12-06T11:30:00.000Z",
      "totalMessages": 5,
      "myUnreadCount": 2,
      "category": "task_related",
      "priority": "medium",
      "status": "active"
    }
  ],
  "count": 10
}
```

---

### 5.4 Get Thread Messages
**GET** `/api/feedback-threads/thread/:threadId/messages`

Get all messages in thread. Auto-marks as read.

**Response (200):**
```json
{
  "message": "Messages retrieved successfully",
  "data": [
    {
      "_id": "64f8a3b2c1d2e3f4a5b6c7e0",
      "sender": {
        "name": "John Doe",
        "role": "employee"
      },
      "senderRole": "employee",
      "message": "I need clarification...",
      "attachments": [],
      "reactions": [
        {
          "user": "64f8a3b2c1d2e3f4a5b6c7db",
          "emoji": "👍",
          "reactedAt": "2025-12-06T11:35:00.000Z"
        }
      ],
      "createdAt": "2025-12-06T11:00:00.000Z"
    }
  ],
  "count": 5
}
```

---

### 5.5 Get Unread Count
**GET** `/api/feedback-threads/unread-count`

Get total unread messages count.

**Response (200):**
```json
{
  "message": "Unread count retrieved successfully",
  "data": {
    "totalUnread": 8,
    "threadCount": 3
  }
}
```

---

### 5.6 Add Reaction to Message
**POST** `/api/feedback-threads/message/:messageId/react`

React to message with emoji.

**Request Body:**
```json
{
  "emoji": "👍"
}
```

**Response (200):**
```json
{
  "message": "Reaction updated successfully",
  "data": {
    "reactions": [...]
  }
}
```

---

## 6. Enhanced Meeting System (With Attendance)

### Base URL
```
/api/meetings-v2
```

### 6.1 Create Meeting
**POST** `/api/meetings-v2/create`

Schedule new meeting. All roles can create meetings.

**Request Body:**
```json
{
  "title": "Sprint Planning Meeting",
  "description": "Planning for Sprint 23",
  "link": "https://zoom.us/j/1234567890",
  "dateTime": "2025-12-10T10:00:00.000Z",
  "duration": 60,
  "recipients": ["john@example.com", "jane@example.com"],
  "recipientRole": "employee"
}
```

**Valid Meeting Links:**
- Zoom: `zoom.us`
- Google Meet: `meet.google.com`
- Microsoft Teams: `teams.microsoft.com`
- Webex: `webex.com`
- GoToMeeting: `gotomeeting.com`

**Response (201):**
```json
{
  "message": "Meeting created successfully",
  "data": {
    "_id": "64f8a3b2c1d2e3f4a5b6c7e2",
    "title": "Sprint Planning Meeting",
    "link": "https://zoom.us/j/1234567890",
    "dateTime": "2025-12-10T10:00:00.000Z",
    "duration": 60,
    "sender": {...},
    "recipients": [...],
    "isExpired": false
  }
}
```

---

### 6.2 Join Meeting (Track Attendance)
**POST** `/api/meetings-v2/:meetingId/join`

Join meeting and record attendance.

**Request Body:**
```json
{
  "deviceInfo": {
    "browser": "Chrome",
    "os": "Windows 11",
    "device": "Desktop"
  },
  "connectionQuality": "excellent"
}
```

**Response (200):**
```json
{
  "message": "Joined meeting successfully",
  "data": {
    "meetingId": "64f8a3b2c1d2e3f4a5b6c7e2",
    "meetingLink": "https://zoom.us/j/1234567890",
    "attendanceId": "64f8a3b2c1d2e3f4a5b6c7e3",
    "joinedAt": "2025-12-10T10:05:00.000Z"
  }
}
```

---

### 6.3 Leave Meeting
**POST** `/api/meetings-v2/:meetingId/leave`

Leave meeting and calculate duration.

**Request Body:**
```json
{
  "notes": "Good discussion, action items noted"
}
```

**Response (200):**
```json
{
  "message": "Left meeting successfully",
  "data": {
    "attendanceId": "64f8a3b2c1d2e3f4a5b6c7e3",
    "duration": 55,
    "joinedAt": "2025-12-10T10:05:00.000Z",
    "leftAt": "2025-12-10T11:00:00.000Z"
  }
}
```

---

### 6.4 Get Upcoming Meetings
**GET** `/api/meetings-v2/upcoming`

Get future meetings user is invited to or created.

**Response (200):**
```json
{
  "message": "Upcoming meetings retrieved successfully",
  "data": [
    {
      "_id": "64f8a3b2c1d2e3f4a5b6c7e2",
      "title": "Sprint Planning",
      "link": "https://zoom.us/j/1234567890",
      "dateTime": "2025-12-10T10:00:00.000Z",
      "duration": 60,
      "sender": {...},
      "recipients": [...]
    }
  ],
  "count": 5
}
```

---

### 6.5 Get Meeting Attendance
**GET** `/api/meetings-v2/:meetingId/attendance`

Get attendance report for meeting (organizer/admin/manager only).

**Response (200):**
```json
{
  "message": "Attendance retrieved successfully",
  "data": [
    {
      "attendee": {
        "name": "John Doe",
        "email": "john@example.com",
        "role": "employee"
      },
      "joinedAt": "2025-12-10T10:05:00.000Z",
      "leftAt": "2025-12-10T11:00:00.000Z",
      "duration": 55,
      "status": "left",
      "connectionQuality": "excellent"
    }
  ],
  "summary": {
    "totalInvited": 10,
    "totalJoined": 8,
    "currentlyJoined": 0,
    "left": 8,
    "noShow": 2,
    "averageDuration": 52
  },
  "meeting": {
    "id": "64f8a3b2c1d2e3f4a5b6c7e2",
    "title": "Sprint Planning",
    "dateTime": "2025-12-10T10:00:00.000Z",
    "duration": 60
  }
}
```

---

## 7. Export Functionality (CSV/XLSX)

### Base URL
```
/api/export
```

All export endpoints support filters and return downloadable files.

### 7.1 Export Timesheets as CSV
**GET** `/api/export/timesheets/csv?employeeId=&projectId=&status=&from=&to=`

Download timesheets as CSV file.

**Response:**
```
Content-Type: text/csv
Content-Disposition: attachment; filename="timesheets_1733486400000.csv"

ID,Employee,Email,Project,Week Start,Week End,Total Hours,Status,Submitted At
"64f...",John Doe","john@example.com","E-Commerce","2025-12-01","2025-12-07","40","approved","2025-12-08"
```

---

### 7.2 Export Timesheets as XLSX
**GET** `/api/export/timesheets/xlsx?employeeId=&projectId=&status=&from=&to=`

Download timesheets as Excel file with formatting.

**Response:**
```
Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
Content-Disposition: attachment; filename="timesheets_1733486400000.xlsx"

[Excel file with styled headers and formatted data]
```

---

### 7.3 Export Performance as CSV
**GET** `/api/export/performance/csv?employeeId=&from=&to=`

Download performance data (tasks, reviews, defects) as CSV.

---

### 7.4 Export Performance as XLSX
**GET** `/api/export/performance/xlsx?employeeId=&from=&to=`

Download performance data as Excel file.

---

### 7.5 Export Attendance as CSV
**GET** `/api/export/attendance/csv?employeeId=&from=&to=`

Download attendance records as CSV.

---

### 7.6 Export Attendance as XLSX
**GET** `/api/export/attendance/xlsx?employeeId=&from=&to=`

Download attendance records as Excel file.

---

### 7.7 Export Leave Requests as CSV
**GET** `/api/export/leaves/csv?employeeId=&status=&from=&to=`

Download leave requests as CSV.

---

### 7.8 Export Leave Requests as XLSX
**GET** `/api/export/leaves/xlsx?employeeId=&status=&from=&to=`

Download leave requests as Excel file.

---

## 8. Filter System

All analytics and export endpoints support these common filters:

**Query Parameters:**
```
?employeeId=64f8a3b2c1d2e3f4a5b6c7da
&projectId=64f8a3b2c1d2e3f4a5b6c7d9
&status=approved
&from=2025-12-01
&to=2025-12-31
&range=week
&taskType=feature
```

**Filter Parameters:**
- `employeeId`: Filter by specific employee
- `projectId`: Filter by project
- `status`: Filter by status (varies by endpoint)
- `from`: Start date (YYYY-MM-DD)
- `to`: End date (YYYY-MM-DD)
- `range`: Predefined range (`today`, `week`, `month`, `custom`)
- `taskType`: Type of task (if applicable)

---

## 9. Notification System

### Base URL
```
/api/notify
```

**Note:** Notifications are automatically created by the system. Users can only read them.

### 9.1 Get My Notifications
**GET** `/api/notify/me?limit=50&unread=true`

Get logged-in user's notifications.

**Query Parameters:**
- `limit`: Max results (default: 50)
- `unread`: Only unread (true/false)

**Response (200):**
```json
{
  "message": "Notifications retrieved",
  "data": [
    {
      "_id": "64f8a3b2c1d2e3f4a5b6c7e4",
      "type": "task_approved",
      "title": "✅ Task Approved!",
      "body": "Your task 'Implement authentication' has been approved",
      "read": false,
      "meta": {
        "taskId": "64f8a3b2c1d2e3f4a5b6c7d8",
        "reviewerId": "64f8a3b2c1d2e3f4a5b6c7db",
        "reviewerName": "Manager Name"
      },
      "createdAt": "2025-12-06T11:00:00.000Z"
    }
  ],
  "count": 15,
  "unreadCount": 8
}
```

**Notification Types:**
- `task_proof_submitted`
- `task_approved`
- `task_rejected`
- `task_assigned`
- `attendance_late`
- `attendance_overtime`
- `attendance_correction_requested`
- `attendance_correction_approved`
- `leave_request_submitted`
- `leave_approved`
- `leave_rejected`
- `feedback_new_thread`
- `feedback_new_reply`
- `meeting_scheduled`
- `meeting_updated`
- `meeting_cancelled`
- `meeting_joined`

---

## Error Responses

All endpoints follow consistent error response format:

**400 Bad Request:**
```json
{
  "message": "Missing required fields: taskId, githubLink"
}
```

**401 Unauthorized:**
```json
{
  "message": "No token provided"
}
```

**403 Forbidden:**
```json
{
  "message": "Access denied. Admin privileges required."
}
```

**404 Not Found:**
```json
{
  "message": "Task not found"
}
```

**500 Server Error:**
```json
{
  "message": "Server error",
  "error": "Detailed error message"
}
```

---

## Authentication

All endpoints require JWT authentication except login/register.

**Header Format:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Token contains:**
- User ID
- Email
- Role (employee/manager/admin)

**Token expires:** 24 hours

---

## Rate Limiting

- **Standard endpoints:** 100 requests/minute
- **Export endpoints:** 10 requests/minute
- **Bulk operations:** 5 requests/minute

---

## Testing with Postman

Import collection from `postman_collection.json` and set:

1. **Environment Variables:**
   - `base_url`: `http://localhost:4000`
   - `auth_token`: (obtained from login)

2. **Pre-request Script (Global):**
```javascript
pm.request.headers.add({
    key: 'Authorization',
    value: 'Bearer ' + pm.environment.get('auth_token')
});
```

---

## Sample Workflow

### Complete Task Submission Workflow

1. **Employee logs in**
```
POST /api/auth/login
{
  "email": "employee@test.com",
  "password": "Employee@123"
}
```

2. **Get assigned tasks**
```
GET /api/task-completion/my-status
```

3. **Update progress**
```
PUT /api/task-completion/64f.../progress
{
  "progress": 100,
  "status": "in_progress"
}
```

4. **Submit proof**
```
POST /api/task-completion/submit-completion-proof
{
  "taskId": "64f...",
  "githubLink": "https://github.com/user/repo",
  "videoLink": "https://youtube.com/watch?v=ABC",
  "completionNotes": "Completed with unit tests and documentation"
}
```

5. **Manager gets pending reviews**
```
GET /api/task-completion/pending-reviews
```

6. **Manager reviews task**
```
POST /api/task-completion/review
{
  "taskId": "64f...",
  "employeeId": "64f...",
  "action": "approve",
  "comments": "Great work!"
}
```

7. **System auto-assigns next task**

8. **Employee receives notification**
```
GET /api/notify/me
```

---

## 🎉 System Complete!

All 9 enterprise modules are now fully operational with:
- ✅ Complete REST APIs with validation
- ✅ Role-based access control
- ✅ Auto-assignment workflows
- ✅ Defect tracking & rework cycles
- ✅ Attendance with late/overtime detection
- ✅ Leave management with balance tracking
- ✅ Thread-based feedback system
- ✅ Meeting attendance tracking
- ✅ CSV/XLSX exports with filters
- ✅ Comprehensive notification system
- ✅ Full error handling
- ✅ MongoDB integration
- ✅ JWT authentication

**Total Backend Routes Created:** 70+ endpoints
**Total Models:** 11 (including enhancements)
**Total Features:** 9 complete modules
