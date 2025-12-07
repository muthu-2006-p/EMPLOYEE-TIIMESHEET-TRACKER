// Test script to check analytics reports
const mongoose = require('mongoose');
require('dotenv').config();

const AnalyticsReport = require('./src/models/AnalyticsReport');

async function checkReports() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB');
        
        // Check all reports
        const allReports = await AnalyticsReport.find().populate('manager', 'name email');
        console.log(`\n📊 Total reports in database: ${allReports.length}`);
        
        if (allReports.length > 0) {
            console.log('\n📋 All Reports:');
            allReports.forEach((report, idx) => {
                console.log(`${idx + 1}. "${report.title}" by ${report.manager?.name || 'Unknown'}`);
                console.log(`   Status: ${report.status}`);
                console.log(`   Sent to Admin: ${report.sentToAdmin}`);
                console.log(`   Created: ${report.createdAt}`);
            });
        }
        
        // Check reports sent to admin
        const sentReports = await AnalyticsReport.find({ sentToAdmin: true }).populate('manager', 'name email');
        console.log(`\n📤 Reports sent to admin: ${sentReports.length}`);
        
        if (sentReports.length > 0) {
            console.log('\n📋 Sent Reports:');
            sentReports.forEach((report, idx) => {
                console.log(`${idx + 1}. "${report.title}" by ${report.manager?.name || 'Unknown'}`);
                console.log(`   Sent At: ${report.sentAt}`);
                console.log(`   Status: ${report.status}`);
            });
        }
        
        await mongoose.disconnect();
        console.log('\n✅ Done');
        
    } catch (err) {
        console.error('❌ Error:', err);
        process.exit(1);
    }
}

checkReports();
