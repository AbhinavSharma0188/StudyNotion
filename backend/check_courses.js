const mongoose = require('mongoose');
require('dotenv').config();
const Course = require('./models/Course');
const Category = require('./models/category');

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("DB Connected");
        
        const courses = await Course.find({});
        console.log(`Total Courses: ${courses.length}`);
        courses.forEach(c => console.log(`- ${c.courseName} (Status: ${c.status})`));
        
        const categories = await Category.find({}).populate('courses');
        console.log(`\nTotal Categories: ${categories.length}`);
        categories.forEach(c => {
             console.log(`- ${c.name} has ${c.courses.length} courses:`);
             c.courses.forEach(course => console.log(`  * ${course.courseName} (${course.status})`));
        });

        process.exit(0);
    } catch(err) {
        console.error(err);
        process.exit(1);
    }
}

dbConnect();
