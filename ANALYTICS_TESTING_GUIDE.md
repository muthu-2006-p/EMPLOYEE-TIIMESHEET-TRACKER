# 🧪 Analytics Testing Guide

## Quick Test Checklist

### ✅ Step 1: Access Analytics Page
1. Open http://localhost:4000
2. Login as Manager
3. Navigate to **Analytics** tab
4. **Expected**: You should see filter section, stats cards, and 5 charts

---

### ✅ Step 2: Test Basic Filters

#### Test Employee Filter
1. Click **Employee** dropdown
2. Select any employee
3. **Expected**: 
   - Stats update instantly
   - Charts rebuild with employee's data
   - Filter summary appears below buttons

#### Test Date Range
1. Click **Quick Range** dropdown
2. Select "Last 30 Days"
3. **Expected**:
   - From/To date fields auto-fill
   - Data filters immediately
   - Charts update

#### Test Project Filter
1. Select a project from dropdown
2. **Expected**:
   - Only that project's data shows
   - Charts reflect project data

---

### ✅ Step 3: Test Advanced Filters

#### Test Hours Range
1. Enter **Min Hours**: 5
2. Enter **Max Hours**: 10
3. Click **Apply Filters**
4. **Expected**: Only timesheets between 5-10 hours show

#### Test Overtime Filter
1. Select **Overtime: With Overtime**
2. **Expected**: Only entries with overtime show

#### Test Department Filter
1. Select **Department: IT**
2. **Expected**: Only IT department employees' data shows

---

### ✅ Step 4: Test Exports

#### Test CSV Export
1. Apply any filter
2. Click **📄 Download CSV**
3. **Expected**: 
   - File downloads as `analytics_YYYY-MM-DD.csv`
   - Opens in Excel/Sheets
   - Contains filtered data with 9 columns

#### Test XLSX Export
1. Click **📥 Download XLSX**
2. First time: Alert says "Loading XLSX library"
3. Click again
4. **Expected**: 
   - Excel file downloads
   - Formatted with column widths
   - Contains all filtered data

#### Test PDF Export
1. Click **📑 Generate PDF**
2. First time: Alert says "Loading PDF library"
3. Click again
4. **Expected**:
   - PDF file downloads
   - Shows report header, stats, table
   - Professional formatting

---

### ✅ Step 5: Test Send to Admin

1. Apply some filters
2. Click **📤 Send to Admin**
3. **Expected**:
   - Success message appears
   - Admin receives feedback thread
   - Report includes:
     - Filter summary
     - Statistics
     - Top 5 performers
     - Top 5 projects
     - Status breakdown

**To Verify**:
- Logout
- Login as Admin
- Go to Feedback tab
- Check for new analytics report

---

### ✅ Step 6: Test Sorting

1. Select **Sort By: Hours (High to Low)**
2. **Expected**: Charts reorder by highest hours first
3. Try other sort options

---

### ✅ Step 7: Test Clear Filters

1. Apply multiple filters
2. Click **🔄 Clear All Filters**
3. **Expected**:
   - All dropdowns reset
   - All date fields clear
   - Shows all data again
   - Filter summary disappears

---

### ✅ Step 8: Test Filter Summary

1. Apply these filters:
   - Employee: John Doe
   - Date: Last Month
   - Status: Approved
2. **Expected**:
   - Summary box appears below buttons
   - Shows: "Employee: John Doe | From: 2025-11-01 | To: 2025-11-30 | Status: Approved"

---

### ✅ Step 9: Test Quick Date Ranges

Try each quick range option:
- ✅ Today
- ✅ Yesterday
- ✅ This Week
- ✅ Last Week
- ✅ This Month
- ✅ Last Month
- ✅ Last 7 Days
- ✅ Last 30 Days
- ✅ This Quarter
- ✅ This Year

**Expected**: From/To dates auto-fill correctly for each

---

### ✅ Step 10: Test Stats Cards

Check all 6 stat cards update when filters applied:
1. ✅ Total Timesheets - Count changes
2. ✅ Total Hours - Sum changes
3. ✅ Overtime Hours - Sum changes
4. ✅ Active Employees - Unique count changes
5. ✅ Active Projects - Unique count changes
6. ✅ Avg Hours/Day - Average recalculates

---

### ✅ Step 11: Test Charts

Check all 5 charts update with filters:
1. ✅ Hours by Project (Bar Chart)
2. ✅ Hours by Task (Doughnut Chart)
3. ✅ Timesheets by Status (Pie Chart)
4. ✅ Hours Per Day (Line Chart)
5. ✅ Employee Utilization (Bar Chart)

**Expected**: Charts rebuild instantly when filters change

---

## 🐛 Common Issues & Solutions

### Issue: Filters not applying
**Solution**: 
- Check browser console (F12) for errors
- Ensure data loaded (stats show numbers)
- Click "Apply Filters" button manually
- Refresh page

### Issue: Charts not showing
**Solution**:
- Check internet connection (Chart.js CDN)
- Clear browser cache
- Check console for errors
- Refresh page

### Issue: Export not working
**Solution**:
- For XLSX/PDF: Click twice (first loads library)
- Check browser download permissions
- Disable popup blocker
- Check console for errors

### Issue: Send to Admin fails
**Solution**:
- Verify admin users exist
- Check network tab for API errors
- Ensure logged in as manager
- Check token is valid

---

## 🎯 Expected Behavior Summary

✅ **Instant Filtering**: No page reload, updates happen immediately
✅ **Client-Side Processing**: Fast, no server delays
✅ **Auto Library Loading**: XLSX/PDF libraries load on first use
✅ **Chart Destruction**: Old charts cleared before new ones drawn
✅ **Real-Time Stats**: All 6 stats recalculate instantly
✅ **Filter Memory**: Applied filters persist until cleared
✅ **Responsive UI**: Works on desktop and mobile
✅ **Error Handling**: User-friendly error messages

---

## 📊 Test Data Requirements

For full testing, ensure you have:
- ✅ At least 3 employees
- ✅ At least 2 projects
- ✅ At least 5 tasks
- ✅ At least 10 timesheets
- ✅ Some timesheets with overtime
- ✅ Timesheets with different statuses
- ✅ Date range spanning multiple weeks

---

## 🔍 Browser Console Checks

Open Console (F12) and verify:
1. ✅ No JavaScript errors
2. ✅ `analyticsData` object populated
3. ✅ Chart.js loaded successfully
4. ✅ All API calls return 200 status
5. ✅ Filter functions execute without errors

---

## ✅ Success Criteria

Test is successful when:
- ✅ All 15+ filters work
- ✅ All 3 export formats download
- ✅ All 6 stats update correctly
- ✅ All 5 charts redraw properly
- ✅ Send to Admin creates feedback thread
- ✅ Filter summary displays correctly
- ✅ No console errors
- ✅ UI is responsive and smooth

---

## 🚀 Performance Benchmarks

Expected performance:
- **Initial Page Load**: < 3 seconds
- **Filter Application**: < 500ms
- **Chart Redraw**: < 500ms
- **CSV Export**: < 1 second
- **XLSX Export**: 1-3 seconds
- **PDF Export**: 2-4 seconds

If slower, check:
- Network connection
- Data size (large datasets may be slower)
- Browser performance

---

## 📞 Reporting Issues

If you find issues, report with:
1. **Browser**: Chrome/Firefox/Edge version
2. **Steps to Reproduce**: Exact clicks/actions
3. **Expected vs Actual**: What should happen vs what happened
4. **Console Errors**: Copy from F12 console
5. **Network Tab**: Any failed API calls
6. **Screenshots**: If UI issue

---

**Happy Testing! 🎉**

All features should work smoothly. The analytics dashboard is now production-ready!
