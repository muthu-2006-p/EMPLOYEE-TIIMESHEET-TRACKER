const mongoose = require('mongoose');
require('dotenv').config();

const Attendance = require('./src/models/Attendance');
const User = require('./src/models/User');

async function addTestAttendance() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Find an employee
        const employee = await User.findOne({ role: 'employee' });
        if (!employee) {
            console.log('❌ No employee found. Please create an employee first.');
            process.exit(1);
        }

        console.log(`📋 Found employee: ${employee.name} (${employee.email})`);

        // Create attendance records for the past 5 days
        const today = new Date();
        const attendanceRecords = [];

        for (let i = 0; i < 5; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            date.setHours(0, 0, 0, 0);

            // Check if attendance already exists
            const existing = await Attendance.findOne({
                employee: employee._id,
                date: date
            });

            if (existing) {
                console.log(`⏭️  Attendance for ${date.toDateString()} already exists, skipping...`);
                continue;
            }

            const checkIn = new Date(date);
            checkIn.setHours(9, Math.floor(Math.random() * 30), 0); // 9:00-9:30 AM

            const checkOut = new Date(date);
            checkOut.setHours(17, Math.floor(Math.random() * 60), 0); // 5:00-6:00 PM

            const totalHours = (checkOut - checkIn) / (1000 * 60 * 60);
            const overtimeHours = Math.max(0, totalHours - 8);

            const attendance = await Attendance.create({
                employee: employee._id,
                date: date,
                checkInTime: checkIn,
                checkOutTime: checkOut,
                totalHours: parseFloat(totalHours.toFixed(2)),
                overtimeHours: parseFloat(overtimeHours.toFixed(2)),
                status: 'checked_out',
                location: 'office',
                isLate: checkIn.getHours() > 9 || (checkIn.getHours() === 9 && checkIn.getMinutes() > 15)
            });

            attendanceRecords.push(attendance);
            console.log(`✅ Created attendance for ${date.toDateString()}: ${checkIn.toLocaleTimeString()} - ${checkOut.toLocaleTimeString()}`);
        }

        console.log(`\n🎉 Successfully created ${attendanceRecords.length} attendance records!`);
        console.log('\n📝 Next steps:');
        console.log('1. Login as employee:', employee.email);
        console.log('2. Go to Attendance tab → View history');
        console.log('3. Click "🔧 Request Correction" on any record');
        console.log('4. Enter reason and corrected times');
        console.log('5. Login as manager to approve/reject');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

addTestAttendance();
