const mongoose = require('mongoose');
require('dotenv').config();

const AnalyticsReport = require('./src/models/AnalyticsReport');

async function listReports() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB\n');
        
        const reports = await AnalyticsReport.find({ status: { $in: ['sent', 'viewed', 'downloaded'] } }).sort({ createdAt: -1 });
        
        console.log(`📊 Total reports: ${reports.length}\n`);
        
        reports.forEach((report, idx) => {
            console.log(`Report #${idx + 1}:`);
            console.log(`  ID: ${report._id}`);
            console.log(`  Title: ${report.title}`);
            console.log(`  Status: ${report.status}`);
            console.log(`  Created: ${report.createdAt}`);
            console.log(`  Sent: ${report.sentAt || 'Not sent'}`);
            console.log(`  Has data: ${!!report.data}`);
            if (report.data) {
                console.log(`  Total timesheets: ${report.data.timesheets?.total || 0}`);
                console.log(`  Total hours: ${report.data.timesheets?.totalHours || 0}`);
                console.log(`  Top performers: ${report.data.rankings?.topPerformers?.length || 0}`);
            }
            console.log('');
        });
        
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        process.exit(1);
    }
}

listReports();
