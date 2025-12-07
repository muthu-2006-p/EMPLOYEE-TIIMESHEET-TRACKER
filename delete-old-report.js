const mongoose = require('mongoose');
require('dotenv').config();

const AnalyticsReport = require('./src/models/AnalyticsReport');

async function deleteReport() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');
        
        const reportId = '6934794f311ce28843d0c0ea';
        
        const result = await AnalyticsReport.deleteOne({ _id: reportId });
        
        if (result.deletedCount > 0) {
            console.log('✅ Old report deleted successfully');
        } else {
            console.log('❌ Report not found');
        }
        
        // Check remaining reports
        const count = await AnalyticsReport.countDocuments();
        console.log(`📊 Remaining reports: ${count}`);
        
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        process.exit(1);
    }
}

deleteReport();
