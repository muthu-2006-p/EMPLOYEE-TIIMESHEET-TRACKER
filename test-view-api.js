const mongoose = require('mongoose');
require('dotenv').config();

const AnalyticsReport = require('./src/models/AnalyticsReport');
const User = require('./src/models/User');

async function testViewAPI() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB\n');
        
        const reportId = '693481586795a0dab3879bc2';
        
        const report = await AnalyticsReport.findById(reportId)
            .populate('manager', 'name email department');
        
        if (!report) {
            console.log('❌ Report not found');
            return;
        }
        
        console.log('📊 Report Retrieved:');
        console.log('  Title:', report.title);
        console.log('  Manager:', report.manager);
        console.log('  Date Range:', report.dateRange);
        console.log('  Status:', report.status);
        console.log('\n📦 Data in report.data:');
        console.log('  Has data:', !!report.data);
        console.log('  Timesheets total:', report.data?.timesheets?.total);
        console.log('  Total hours:', report.data?.timesheets?.totalHours);
        console.log('  Top performers:', report.data?.rankings?.topPerformers?.length);
        
        console.log('\n📄 This is what the API returns:');
        const apiResponse = JSON.parse(JSON.stringify(report));
        console.log(JSON.stringify({
            manager: apiResponse.manager,
            dateRange: apiResponse.dateRange,
            data: apiResponse.data
        }, null, 2));
        
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        process.exit(1);
    }
}

testViewAPI();
