const mongoose = require('mongoose');
require('dotenv').config();

const AnalyticsReport = require('./src/models/AnalyticsReport');

async function checkReport() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');
        
        const reportId = '693481586795a0dab3879bc2';
        const report = await AnalyticsReport.findById(reportId);
        
        if (!report) {
            console.log('❌ Report not found');
            return;
        }
        
        console.log('\n📊 Report Details:');
        console.log('Title:', report.title);
        console.log('Manager ID:', report.manager);
        console.log('Date Range:', report.dateRange);
        console.log('Status:', report.status);
        console.log('\n📦 Data Object:');
        console.log('Has data:', !!report.data);
        if (report.data) {
            console.log('Has timesheets:', !!report.data.timesheets);
            console.log('Total timesheets:', report.data.timesheets?.total);
            console.log('Total hours:', report.data.timesheets?.totalHours);
            console.log('Has rankings:', !!report.data.rankings);
            console.log('Top performers count:', report.data.rankings?.topPerformers?.length);
        }
        console.log('\n📄 Full Data:');
        console.log(JSON.stringify(report.data, null, 2));
        
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        process.exit(1);
    }
}

checkReport();
