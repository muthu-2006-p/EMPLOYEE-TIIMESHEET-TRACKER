# Analytics Reports Feature - Manager to Admin

## 📊 Overview

This feature enables **managers** to generate comprehensive analytics reports and send them to **admins** for performance review and analysis. Admins can view detailed metrics, download reports, and provide feedback.

---

## 🎯 Key Features

### For Managers:
1. **Create Custom Reports** - Generate reports for specific date ranges
2. **Automated Data Collection** - System automatically aggregates:
   - Timesheet analytics (hours, status, by employee/project/task)
   - Task completion metrics
   - Attendance records
   - Leave requests
   - Performance rankings
3. **Send to Admin** - One-click submission to admin dashboard
4. **Track Status** - Monitor if admin has viewed/downloaded your report

### For Admins:
1. **View All Reports** - See all reports from all managers
2. **Detailed Analysis** - Interactive report viewer with:
   - Top performers ranking (🥇🥈🥉)
   - Employees needing improvement
   - Key performance metrics
   - Comprehensive data tables
3. **Download Reports** - Export to CSV format
4. **Provide Feedback** - Rate reports and add notes for managers

---

## 🚀 How to Use

### Manager Workflow

#### Step 1: Navigate to Reports Tab
1. Login as **Manager**
2. Go to Manager Dashboard
3. Click **"📈 Reports to Admin"** tab

#### Step 2: Create New Report
1. Click **"➕ Create New Report"** button
2. Fill in the form:
   - **Title**: e.g., "Q4 2024 Team Performance"
   - **Description**: Brief summary of the report
   - **Report Type**: 
     - Team Performance (recommended)
     - Project Status
     - Timesheet Summary
     - Custom
   - **Date Range**: Start and End dates

#### Step 3: Generate & Send
1. Click **"✓ Generate & Send to Admin"**
2. System will:
   - Create the report
   - Collect all data automatically
   - Calculate performance metrics
   - Send to admin
3. You'll see confirmation: "✅ Report generated and sent to admin successfully!"

#### Step 4: Track Your Reports
- View all your submitted reports in the table
- Check status:
  - 📤 **Sent** - Admin hasn't viewed yet
  - 👀 **Viewed** - Admin has opened the report
  - 💾 **Downloaded** - Admin has downloaded it
- See when admin viewed your report
- Click **"View"** to see full report details

---

### Admin Workflow

#### Step 1: Access Reports
1. Login as **Admin**
2. Open Admin Dashboard (`dashboard_admin.html`)
3. Click **"Reports"** in the navigation menu

#### Step 2: Review Reports
- View all reports from all managers
- Each report card shows:
  - Report title and description
  - Manager name and department
  - Date range covered
  - Status badge (New/Viewed/Downloaded)
  - Submission timestamp

#### Step 3: View Full Report
1. Click **"📊 View Full Report"**
2. Interactive modal displays:
   - **Key Metrics** (4 colorful cards):
     - Total Timesheets
     - Total Hours
     - Tasks Completed
     - Present Days
   - **🏆 Top Performers Table**:
     - Rank (🥇🥈🥉 for top 3)
     - Employee name
     - Performance score (0-100)
     - Task completion rate
     - Attendance rate
     - Average hours per day
   - **⚠️ Needs Improvement** (if any):
     - Employees with issues
     - Specific problems identified

#### Step 4: Download Report
1. Click **"💾 Download Report"** (in modal or card)
2. CSV file will download with:
   - Report metadata
   - Top performers data
   - Improvement areas
3. System automatically marks as "Downloaded"

#### Step 5: Provide Feedback
1. Click **"💬 Add Feedback"**
2. Enter your notes/comments
3. Rate the report (1-5)
4. Manager can see your feedback in future

---

## 📈 Performance Metrics Explained

### Performance Score Calculation
The system calculates a weighted score (0-100) based on:

```
Score = (Task Completion Rate × 40%) + 
        (Attendance Rate × 30%) + 
        (Work Hours Score × 30%)
```

### Categories:
- **🏆 Top Performers**: Score ≥ 70%
- **⚠️ Needs Improvement**: Score < 50%

### Issues Identified:
- "Low task completion rate" - Less than 50% tasks completed
- "Poor attendance" - Less than 80% attendance
- "Low work hours" - Less than 6 hours average per day

---

## 🔄 API Endpoints

### Manager Endpoints
```javascript
POST /api/analytics-report/create
  - Create new report (draft)
  - Body: { title, description, reportType, dateRange }

POST /api/analytics-report/generate/:id
  - Generate data for report
  - Automatically collects all metrics

POST /api/analytics-report/send/:id
  - Send report to admin

GET /api/analytics-report/my-reports
  - Get all reports created by manager

DELETE /api/analytics-report/:id
  - Delete draft report
```

### Admin Endpoints
```javascript
GET /api/analytics-report/admin/all
  - Get all reports sent by all managers

GET /api/analytics-report/admin/view/:id
  - View full report details
  - Marks as "viewed" automatically

POST /api/analytics-report/admin/download/:id
  - Mark report as downloaded

PUT /api/analytics-report/admin/feedback/:id
  - Add feedback and rating
  - Body: { adminNotes, adminRating }
```

---

## 📊 Data Included in Reports

### 1. Timesheet Analytics
- Total timesheets (by status: approved, pending, rejected)
- Total hours worked
- **By Employee**:
  - Timesheet count
  - Total hours
  - Average hours per day
- **By Project**:
  - Hours allocated
  - Percentage distribution
- **By Task**:
  - Hours spent
  - Top 10 tasks

### 2. Task Analytics
- Total tasks
- Completed vs In Progress vs Pending
- **By Employee**:
  - Completion count
  - Completion rate
  - Task breakdown

### 3. Attendance Analytics
- Total working days
- Present/Absent/Late days
- **By Employee**:
  - Attendance count by status
  - Attendance rate percentage

### 4. Leave Analytics
- Total leave requests
- Status breakdown (approved/pending/rejected)
- **By Employee**:
  - Leave count
  - Total days taken
- **By Type**:
  - Sick leave, vacation, etc.

### 5. Performance Rankings
- **Top Performers**:
  - Ranked by score
  - Detailed metrics
  - Top 10 displayed
- **Needs Improvement**:
  - Employees below threshold
  - Specific issues identified

---

## 🎨 UI Features

### Manager Dashboard
- **Tab Navigation**: Easy access via new "📈 Reports to Admin" tab
- **Report Table**: 
  - Sortable columns
  - Color-coded status badges
  - Quick action buttons
- **Create Modal**: Clean form with date pickers
- **View Modal**: Full report preview before sending

### Admin Dashboard
- **Card Layout**: Modern, professional design
- **Color-Coded Status**:
  - 🟠 Orange = New/Sent
  - 🔵 Blue = Viewed
  - 🟢 Green = Downloaded
- **Interactive Modals**: 
  - Beautiful gradients
  - Medal icons for top 3 (🥇🥈🥉)
  - Color-coded tables
  - Responsive design

---

## 🔐 Security & Permissions

### Manager Permissions
- Can **only** create reports for their own team
- Can **only** view/edit/delete their own reports
- Cannot access admin features
- Team members automatically filtered by manager ID

### Admin Permissions
- Can view **all** reports from **all** managers
- Can download and provide feedback
- Cannot edit manager's reports
- View action automatically marks report as viewed

---

## 💡 Use Cases

### 1. Quarterly Performance Reviews
**Manager**: Generate Q4 report → Send to admin
**Admin**: Review top performers → Plan promotions/bonuses

### 2. Project Retrospectives
**Manager**: Create project-specific report → Analyze task completion
**Admin**: Identify bottlenecks → Allocate resources

### 3. Team Productivity Analysis
**Manager**: Weekly timesheet summary → Track hours
**Admin**: Compare teams → Identify training needs

### 4. Attendance Monitoring
**Manager**: Monthly attendance report → Flag issues
**Admin**: Review patterns → Take corrective action

---

## 🐛 Troubleshooting

### Report Generation Fails
- **Check**: Date range is valid (start < end)
- **Check**: Team members exist under manager
- **Check**: Data exists for the date range

### Report Not Showing for Admin
- **Verify**: Report status is "sent" (not "draft")
- **Verify**: Manager has sentToAdmin = true
- **Refresh**: Click "Reports" menu again

### Download Not Working
- **Check**: Browser allows CSV downloads
- **Check**: Pop-up blocker is disabled
- **Try**: Different browser

### Performance Score Seems Wrong
- **Note**: Score is weighted average
- **Check**: All metrics have data for calculation
- **Remember**: Minimum values apply (e.g., 6 hrs/day expected)

---

## 📝 Example Report Output (CSV)

```csv
Analytics Report: Q4 2024 Team Performance
Manager: John Smith
Date Range: 10/1/2024 - 12/31/2024

TOP PERFORMERS
Rank,Employee,Score,Task Completion,Attendance,Avg Hours/Day
1,Alice Johnson,95.5%,98%,100%,8.2
2,Bob Williams,88.3%,90%,95%,7.8
3,Carol Davis,85.1%,87%,92%,7.5

NEEDS IMPROVEMENT
Employee,Issues
David Brown,"Low task completion rate, Poor attendance"
Eve Wilson,"Low work hours"
```

---

## 🔄 Auto-Refresh

- Manager reports list: Refreshes when tab is switched
- Admin reports: Refreshes on navigation
- Status updates: Real-time after actions (view/download)

---

## 🎓 Best Practices

### For Managers:
1. **Regular Reports**: Submit weekly or monthly
2. **Clear Titles**: Use descriptive names (e.g., "October Sprint 3 Report")
3. **Meaningful Ranges**: Align with sprint/project cycles
4. **Review First**: Check report before sending

### For Admins:
1. **Timely Review**: Check reports regularly
2. **Provide Feedback**: Help managers improve reporting
3. **Act on Data**: Use insights for decision-making
4. **Archive Downloads**: Keep reports for records

---

## 🚀 Future Enhancements (Planned)

- [ ] PDF export with charts
- [ ] Email notifications when report is viewed
- [ ] Custom metric selection
- [ ] Report templates
- [ ] Comparison between time periods
- [ ] Visual charts in admin view
- [ ] Bulk report generation
- [ ] Scheduled automatic reports

---

## ✅ Testing Checklist

### Manager Tests:
- [ ] Create new report
- [ ] Generate data successfully
- [ ] Send to admin
- [ ] View own report
- [ ] Delete draft report
- [ ] See status updates

### Admin Tests:
- [ ] View all reports
- [ ] View report details
- [ ] Download CSV
- [ ] Add feedback
- [ ] See color-coded status
- [ ] View top performers ranking

---

## 📞 Support

For issues or questions:
1. Check this documentation first
2. Review API error messages in browser console (F12)
3. Check server logs for backend errors
4. Contact system administrator

---

**Version**: 1.0.0  
**Last Updated**: December 6, 2025  
**Module**: Analytics Reports (Manager → Admin)
