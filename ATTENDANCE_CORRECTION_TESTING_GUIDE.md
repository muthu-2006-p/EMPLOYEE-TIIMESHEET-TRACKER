# 🔧 Attendance Correction Feature - Testing Guide

## Overview
The attendance correction feature allows employees to request corrections for their check-in/check-out times, which managers can then approve or reject.

---

## ✅ Test Scenario: Complete Workflow

### Step 1: Login as Employee
1. Open http://localhost:4000
2. Login with employee credentials:
   - **Email:** `muthu2@gmail.com`
   - **Password:** Check with your admin (default employee password)

### Step 2: View Attendance History
1. Click on the **"📅 Attendance"** tab
2. Scroll down to **"My Attendance History"** section
3. You should see a table with attendance records for the past days

### Step 3: Request a Correction
1. Find any attendance record in the history table
2. Click the **"🔧 Request Correction"** button in the Action column
3. When prompted:
   - **Enter reason:** e.g., "Forgot to check in on time, actually arrived at 8:45 AM"
   - **Enter requested Check-In time:** e.g., `08:45` (HH:MM format)
   - **Enter requested Check-Out time:** e.g., `17:30` (or leave blank if only correcting check-in)
4. Click OK to submit
5. You should see: **"✅ Correction request submitted successfully!"**
6. The button will change to show **"Pending Review"** badge

### Step 4: Logout from Employee Account
1. Logout from the employee account

### Step 5: Login as Manager
1. Go back to http://localhost:4000
2. Login with manager credentials:
   - **Email:** `muthucs069@gmail.com` (or your manager account)
   - **Password:** `Muthu-2006`

### Step 6: View Pending Correction Requests
1. Click on the **"🕐 Attendance"** tab
2. Scroll down to **"🔧 Pending Correction Requests"** section
3. You should see the correction request submitted by the employee with:
   - Employee name
   - Date
   - Original check-in/check-out times
   - Requested check-in/check-out times
   - Reason for correction
   - Action buttons (Approve/Reject)

### Step 7: Approve or Reject the Request

#### Option A: Approve
1. Click the **"✓ Approve"** button
2. Confirm the action
3. You should see: **"✅ Correction approved!"**
4. The request will disappear from the pending list
5. The employee's attendance record is now updated with the corrected times

#### Option B: Reject
1. Click the **"✗ Reject"** button
2. When prompted, enter a reason for rejection (optional)
3. You should see: **"✅ Correction rejected!"**
4. The request will disappear from the pending list
5. The employee will be notified of the rejection

### Step 8: Verify the Changes (Back to Employee)
1. Logout from manager account
2. Login again as the employee (`muthu2@gmail.com`)
3. Go to **Attendance → My Attendance History**
4. Check the action column:
   - If **Approved:** Badge shows "Approved" and times are updated
   - If **Rejected:** Badge shows "Rejected" and original times remain

---

## 🎯 Expected Results

### Employee Dashboard
- ✅ "Request Correction" button appears on all attendance records without pending requests
- ✅ Status badges appear after requesting (Pending Review / Approved / Rejected)
- ✅ Cannot request correction again for records with pending/approved/rejected status

### Manager Dashboard
- ✅ Pending correction requests appear in the dedicated table
- ✅ Shows complete information (original vs requested times, reason)
- ✅ Approve button applies the corrections and updates the attendance record
- ✅ Reject button keeps original times and marks the request as rejected
- ✅ After approval/rejection, request disappears from the pending list

---

## 🔍 Troubleshooting

### No "Request Correction" button visible
- **Solution:** Make sure you're logged in as an employee, not manager/admin
- Check that you're viewing the "My Attendance History" section

### "No pending correction requests" message in manager dashboard
- **Solution:** This is correct if no employee has submitted a correction request yet
- Submit a request as an employee first, then check again as manager

### Correction request not appearing for manager
- **Solution:** Refresh the page or switch to another tab and back to Attendance
- Check that you're viewing the "Pending Correction Requests" section, not today's attendance

### Times not updating after approval
- **Solution:** Refresh the employee's attendance history page
- Check that the manager clicked "Approve" and confirmed the action

---

## 📊 Test Data

### Available Test Accounts
- **Employee:** muthu2@gmail.com
- **Manager/Admin:** muthucs069@gmail.com / Muthu-2006

### Sample Correction Scenarios to Test
1. **Forgot to check in:** Request earlier check-in time only
2. **Left early:** Request earlier check-out time only
3. **Both times wrong:** Request corrections for both check-in and check-out
4. **Late arrival:** Request later check-in time (more realistic)

---

## ✨ Feature Highlights

1. **Employee Self-Service:** Employees can request corrections without manager intervention
2. **Manager Approval:** All corrections require manager review and approval
3. **Audit Trail:** System tracks who requested, who approved, and when
4. **Status Visibility:** Clear status badges show the current state of each request
5. **Notification System:** Managers are notified when requests are submitted
6. **Data Integrity:** Original times are preserved until manager approves changes

---

## 🚀 Current Status
✅ Feature is fully implemented and ready for testing
✅ Server running on http://localhost:4000
✅ Test data already exists in the database
