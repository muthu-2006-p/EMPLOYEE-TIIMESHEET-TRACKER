require('dotenv').config();
const mongoose = require('mongoose');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://muthukumar:Muthu2005@cluster0.fvdic.mongodb.net/employeeTimesheetDB');
    console.log('✅ Connected');
    
    const AnalyticsReport = mongoose.model('AnalyticsReport', new mongoose.Schema({}, { strict: false }));
    
    const count = await AnalyticsReport.countDocuments();
    console.log(`\nTotal reports: ${count}`);
    
    if (count > 0) {
      const reports = await AnalyticsReport.find().sort({ createdAt: -1 }).limit(3).lean();
      
      reports.forEach((r, i) => {
        console.log(`\n--- Report ${i + 1} ---`);
        console.log('ID:', r._id);
        console.log('Title:', r.title);
        console.log('Status:', r.status);
        console.log('Manager ID:', r.manager);
        console.log('Report Type:', r.reportType);
        console.log('Has data field:', !!r.data);
        
        if (r.data) {
          console.log('Data keys:', Object.keys(r.data));
          console.log('Data:', JSON.stringify(r.data, null, 2).substring(0, 500));
        }
      });
    }
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
