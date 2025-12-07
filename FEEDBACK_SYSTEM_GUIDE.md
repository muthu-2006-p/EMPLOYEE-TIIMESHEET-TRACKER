# 📩 Feedback System - Role-Based Communication

## Overview
Complete feedback system with hierarchical role-based permissions for employee-manager-admin communication.

## Role-Based Permissions

### 👤 EMPLOYEE
- **Can Send To:** Managers ONLY
- **Can Reply To:** Feedback from Managers
- **Cannot Send To:** Other Employees, Admins directly

### 👔 MANAGER  
- **Can Send To:** Admins AND Employees
- **Can Reply To:** Feedback from Admins and Employees
- **Cannot Send To:** Other Managers

### 👨‍💼 ADMIN
- **Can Send To:** Managers AND Employees  
- **Can Reply To:** Feedback from Managers and Employees
- **Cannot Send To:** Other Admins

## Backend API Endpoints

### 1. Get Available Recipients (Role-Based)
```http
GET /api/feedback/recipients
Authorization: Bearer <token>
```

**Returns:**
- Employee → List of Managers only
- Manager → List of Admins + Employees
- Admin → List of Managers + Employees

**Response:**
```json
{
  "message": "Recipients retrieved successfully",
  "data": [
    {
      "_id": "userId",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "manager",
      "department": "IT",
      "designation": "Senior Manager"
    }
  ],
  "count": 5
}
```

### 2. Send Feedback
```http
POST /api/feedback
Authorization: Bearer <token>
Content-Type: application/json

{
  "to": "userId or email",
  "subject": "Subject line",
  "message": "Message content",
  "priority": "medium",  // optional: low/medium/high
  "category": "general"  // optional: general/task/attendance/leave/performance/other
}
```

**Validation:**
- Checks sender's role vs recipient's role
- Returns 403 if not allowed
- Automatically sends notification to recipient

**Response:**
```json
{
  "message": "Feedback sent",
  "data": {
    "_id": "feedbackId",
    "from": { "name": "Sender", "role": "employee" },
    "to": { "name": "Recipient", "role": "manager" },
    "subject": "Subject",
    "message": "Message",
    "status": "pending",
    "priority": "medium",
    "category": "general",
    "createdAt": "2025-12-06T...",
    "replies": []
  }
}
```

### 3. Reply to Feedback
```http
POST /api/feedback/reply/:feedbackId
Authorization: Bearer <token>
Content-Type: application/json

{
  "message": "Reply message"
}
```

**Behavior:**
- Creates new feedback as reply
- Links to original feedback (parentFeedback field)
- Updates original feedback status to 'replied'
- Adds reply ID to original feedback's replies array
- Sends notification to other party

### 4. Get Inbox (Received Feedback)
```http
GET /api/feedback/my-threads
Authorization: Bearer <token>
```

**Returns:** All feedback where user is sender OR recipient

### 5. Get Unread Count
```http
GET /api/feedback/unread-count
Authorization: Bearer <token>
```

**Response:**
```json
{
  "count": 3
}
```

### 6. Mark as Read
```http
PUT /api/feedback/:id/read
Authorization: Bearer <token>
```

## Frontend Implementation Guide

### Adding Feedback Tab to Dashboards

#### 1. HTML Structure (Add to dashboard)
```html
<!-- Feedback Tab -->
<div class="tab-pane fade" id="feedback">
    <div class="card">
        <div class="card-header">
            <h4>📩 Feedback</h4>
            <button onclick="openSendFeedbackModal()" class="btn btn-primary">
                <i class="fas fa-paper-plane"></i> Send Feedback
            </button>
        </div>
        <div class="card-body">
            <ul class="nav nav-tabs mb-3">
                <li class="nav-item">
                    <a class="nav-link active" data-toggle="tab" href="#inbox">
                        Inbox <span id="inboxCount" class="badge badge-danger">0</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" data-toggle="tab" href="#sent">Sent</a>
                </li>
            </ul>
            
            <div class="tab-content">
                <div class="tab-pane fade show active" id="inbox">
                    <table class="table table-striped">
                        <thead>
                            <tr>
                                <th>From</th>
                                <th>Subject</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody id="inboxList"></tbody>
                    </table>
                </div>
                
                <div class="tab-pane fade" id="sent">
                    <table class="table table-striped">
                        <thead>
                            <tr>
                                <th>To</th>
                                <th>Subject</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody id="sentList"></tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Send Feedback Modal -->
<div class="modal fade" id="sendFeedbackModal" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">📩 Send Feedback</h5>
                <button type="button" class="close" data-dismiss="modal">&times;</button>
            </div>
            <div class="modal-body">
                <form id="sendFeedbackForm" onsubmit="sendFeedback(event)">
                    <div class="form-group">
                        <label>To:</label>
                        <select id="feedbackRecipient" class="form-control" required>
                            <option value="">Select recipient...</option>
                        </select>
                        <small id="recipientHelp" class="form-text text-muted"></small>
                    </div>
                    
                    <div class="form-group">
                        <label>Priority:</label>
                        <select name="priority" class="form-control">
                            <option value="low">Low</option>
                            <option value="medium" selected>Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label>Category:</label>
                        <select name="category" class="form-control">
                            <option value="general">General</option>
                            <option value="task">Task</option>
                            <option value="attendance">Attendance</option>
                            <option value="leave">Leave</option>
                            <option value="performance">Performance</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label>Subject:</label>
                        <input type="text" name="subject" class="form-control" required>
                    </div>
                    
                    <div class="form-group">
                        <label>Message:</label>
                        <textarea name="message" class="form-control" rows="5" required></textarea>
                    </div>
                    
                    <button type="submit" class="btn btn-primary">Send</button>
                </form>
            </div>
        </div>
    </div>
</div>

<!-- View Feedback Thread Modal -->
<div class="modal fade" id="viewFeedbackModal" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="feedbackSubject"></h5>
                <button type="button" class="close" data-dismiss="modal">&times;</button>
            </div>
            <div class="modal-body">
                <div id="feedbackThread"></div>
                
                <hr>
                
                <form id="replyFeedbackForm" onsubmit="replyToFeedback(event)">
                    <div class="form-group">
                        <label>Reply:</label>
                        <textarea name="replyMessage" class="form-control" rows="3" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Send Reply</button>
                </form>
            </div>
        </div>
    </div>
</div>
```

#### 2. JavaScript Functions
```javascript
const token = localStorage.getItem('auth_token');
let currentFeedbackId = null;

// Load feedback on page load
async function loadFeedback() {
    await loadInbox();
    await loadSent();
    await loadUnreadCount();
}

// Get available recipients based on role
async function openSendFeedbackModal() {
    try {
        const response = await fetch('/api/feedback/recipients', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        const data = await response.json();
        const recipients = data.data || [];
        
        const select = document.getElementById('feedbackRecipient');
        select.innerHTML = '<option value="">Select recipient...</option>';
        
        recipients.forEach(user => {
            select.innerHTML += `<option value="${user._id}">${user.name} (${user.role})</option>`;
        });
        
        // Set help text based on current user role
        const userRes = await fetch('/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const userData = await userRes.json();
        const currentUser = userData.user || userData;
        
        let helpText = '';
        if (currentUser.role === 'employee') {
            helpText = 'You can send feedback to managers only';
        } else if (currentUser.role === 'manager') {
            helpText = 'You can send feedback to admins and employees';
        } else if (currentUser.role === 'admin') {
            helpText = 'You can send feedback to managers and employees';
        }
        
        document.getElementById('recipientHelp').textContent = helpText;
        $('#sendFeedbackModal').modal('show');
        
    } catch (err) {
        console.error('Error loading recipients:', err);
        alert('Error loading recipients');
    }
}

// Send feedback
async function sendFeedback(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {
        to: document.getElementById('feedbackRecipient').value,
        subject: formData.get('subject'),
        message: formData.get('message'),
        priority: formData.get('priority'),
        category: formData.get('category')
    };
    
    try {
        const response = await fetch('/api/feedback', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            alert('✅ Feedback sent successfully!');
            $('#sendFeedbackModal').modal('hide');
            event.target.reset();
            await loadFeedback();
        } else {
            alert('Error: ' + result.message);
        }
    } catch (err) {
        console.error('Error sending feedback:', err);
        alert('Error sending feedback');
    }
}

// Load inbox
async function loadInbox() {
    try {
        const response = await fetch('/api/feedback/my-threads', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        const data = await response.json();
        const feedbacks = data.data || [];
        
        // Filter received feedback
        const userRes = await fetch('/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const userData = await userRes.json();
        const currentUser = userData.user || userData;
        
        const received = feedbacks.filter(f => String(f.to._id) === String(currentUser._id));
        
        let html = '';
        received.forEach(feedback => {
            const priorityClass = feedback.priority === 'high' ? 'danger' : feedback.priority === 'medium' ? 'warning' : 'info';
            const statusBadge = feedback.isRead ? 'success' : 'primary';
            const date = new Date(feedback.createdAt).toLocaleString();
            
            html += `<tr class="${!feedback.isRead ? 'font-weight-bold' : ''}">
                <td>${feedback.from.name} <small>(${feedback.from.role})</small></td>
                <td>${feedback.subject}</td>
                <td><span class="badge badge-${priorityClass}">${feedback.priority}</span></td>
                <td><span class="badge badge-${statusBadge}">${feedback.isRead ? 'Read' : 'Unread'}</span></td>
                <td>${date}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="viewFeedback('${feedback._id}')">View</button>
                </td>
            </tr>`;
        });
        
        document.getElementById('inboxList').innerHTML = html || '<tr><td colspan="6" class="text-center">No feedback received</td></tr>';
        
    } catch (err) {
        console.error('Error loading inbox:', err);
    }
}

// Load sent feedback
async function loadSent() {
    try {
        const response = await fetch('/api/feedback/my-threads', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        const data = await response.json();
        const feedbacks = data.data || [];
        
        // Filter sent feedback
        const userRes = await fetch('/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const userData = await userRes.json();
        const currentUser = userData.user || userData;
        
        const sent = feedbacks.filter(f => String(f.from._id) === String(currentUser._id));
        
        let html = '';
        sent.forEach(feedback => {
            const priorityClass = feedback.priority === 'high' ? 'danger' : feedback.priority === 'medium' ? 'warning' : 'info';
            const date = new Date(feedback.createdAt).toLocaleString();
            
            html += `<tr>
                <td>${feedback.to.name} <small>(${feedback.to.role})</small></td>
                <td>${feedback.subject}</td>
                <td><span class="badge badge-${priorityClass}">${feedback.priority}</span></td>
                <td><span class="badge badge-info">${feedback.status}</span></td>
                <td>${date}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="viewFeedback('${feedback._id}')">View</button>
                </td>
            </tr>`;
        });
        
        document.getElementById('sentList').innerHTML = html || '<tr><td colspan="6" class="text-center">No feedback sent</td></tr>';
        
    } catch (err) {
        console.error('Error loading sent feedback:', err);
    }
}

// Load unread count
async function loadUnreadCount() {
    try {
        const response = await fetch('/api/feedback/unread-count', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        const data = await response.json();
        document.getElementById('inboxCount').textContent = data.count || 0;
        
    } catch (err) {
        console.error('Error loading unread count:', err);
    }
}

// View feedback thread
async function viewFeedback(feedbackId) {
    currentFeedbackId = feedbackId;
    
    try {
        // Get current user
        const userRes = await fetch('/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const userData = await userRes.json();
        const currentUser = userData.user || userData;
        
        // Get feedback threads
        const response = await fetch('/api/feedback/my-threads', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        const data = await response.json();
        const feedback = (data.data || []).find(f => f._id === feedbackId);
        
        if (!feedback) {
            alert('Feedback not found');
            return;
        }
        
        // Mark as read if user is recipient
        if (String(feedback.to._id) === String(currentUser._id) && !feedback.isRead) {
            await fetch(`/api/feedback/${feedbackId}/read`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            await loadUnreadCount();
        }
        
        // Display feedback
        document.getElementById('feedbackSubject').textContent = feedback.subject;
        
        const isSender = String(feedback.from._id) === String(currentUser._id);
        
        let threadHtml = `
            <div class="card mb-3">
                <div class="card-body">
                    <h6>${feedback.from.name} <small>(${feedback.from.role})</small> → ${feedback.to.name} <small>(${feedback.to.role})</small></h6>
                    <p class="mb-1">${feedback.message}</p>
                    <small class="text-muted">${new Date(feedback.createdAt).toLocaleString()}</small>
                    <div class="mt-2">
                        <span class="badge badge-${feedback.priority === 'high' ? 'danger' : 'info'}">${feedback.priority}</span>
                        <span class="badge badge-secondary">${feedback.category}</span>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('feedbackThread').innerHTML = threadHtml;
        $('#viewFeedbackModal').modal('show');
        
    } catch (err) {
        console.error('Error viewing feedback:', err);
        alert('Error loading feedback');
    }
}

// Reply to feedback
async function replyToFeedback(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const message = formData.get('replyMessage');
    
    try {
        const response = await fetch(`/api/feedback/reply/${currentFeedbackId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ message })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            alert('✅ Reply sent successfully!');
            $('#viewFeedbackModal').modal('hide');
            event.target.reset();
            await loadFeedback();
        } else {
            alert('Error: ' + result.message);
        }
    } catch (err) {
        console.error('Error replying:', err);
        alert('Error sending reply');
    }
}

// Call on page load
$(document).ready(function() {
    loadFeedback();
});
```

## Testing Role-Based Permissions

### Test Case 1: Employee → Manager ✅
```javascript
// Employee sends to manager
POST /api/feedback
{
  "to": "managerId",
  "subject": "Request for Leave",
  "message": "I need leave tomorrow"
}
// Expected: SUCCESS
```

### Test Case 2: Employee → Admin ❌
```javascript
// Employee tries to send to admin
POST /api/feedback
{
  "to": "adminId",
  "subject": "Request",
  "message": "Message"
}
// Expected: 403 Forbidden - "Employees can only send feedback to managers"
```

### Test Case 3: Manager → Admin ✅
```javascript
// Manager sends to admin
POST /api/feedback
{
  "to": "adminId",
  "subject": "Report",
  "message": "Monthly report"
}
// Expected: SUCCESS
```

### Test Case 4: Manager → Employee ✅
```javascript
// Manager sends to employee
POST /api/feedback
{
  "to": "employeeId",
  "subject": "Performance Review",
  "message": "Good work"
}
// Expected: SUCCESS
```

### Test Case 5: Admin → Manager ✅
```javascript
// Admin sends to manager
POST /api/feedback
{
  "to": "managerId",
  "subject": "Directive",
  "message": "New policy"
}
// Expected: SUCCESS
```

### Test Case 6: Admin → Employee ✅
```javascript
// Admin sends to employee
POST /api/feedback
{
  "to": "employeeId",
  "subject": "Notice",
  "message": "Company update"
}
// Expected: SUCCESS
```

## Summary

✅ **Employee** → Manager only  
✅ **Manager** → Admin + Employees  
✅ **Admin** → Managers + Employees  
✅ Reply system works for all  
✅ Notifications sent automatically  
✅ Thread tracking with parent/child relationships  
✅ Unread count badges  
✅ Priority and category support

The system is **fully functional and role-restricted**!
