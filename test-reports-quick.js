const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://muthukumar:Muthu2005@cluster0.fvdic.mongodb.net/employeeTimesheetDB')
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    
    const AnalyticsReport = require('./src/models/AnalyticsReport');
    
    const reports = await AnalyticsReport.find()
      .populate('manager', 'name email department')
      .sort({ createdAt: -1 })
      .limit(5);
    
    console.log('\n=== LAST 5 REPORTS ===\n');
    
    if (reports.length === 0) {
      console.log('❌ No reports found in database!');
    }
    
    reports.forEach((r, idx) => {
      console.log(`Report ${idx + 1}:`);
      console.log('  ID:', r._id);
      console.log('  Title:', r.title);
      console.log('  Type:', r.reportType);
      console.log('  Manager:', r.manager?.name || 'None');
      console.log('  Status:', r.status);
      console.log('  Created:', r.createdAt);
      console.log('  Has data:', !!r.data);
      
      if (r.data) {
        console.log('  Data structure:', Object.keys(r.data));
        
        // Check specific fields
        if (r.data.timesheets) {
          console.log('    - timesheets:', JSON.stringify(r.data.timesheets));
        }
        if (r.data.tasks) {
          console.log('    - tasks:', JSON.stringify(r.data.tasks));
        }
        if (r.data.attendance) {
          console.log('    - attendance:', JSON.stringify(r.data.attendance));
        }
      } else {
        console.log('  ❌ NO DATA IN REPORT!');
      }
      console.log('---\n');
    });
    
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err.message);
    process.exit(1);
  });
