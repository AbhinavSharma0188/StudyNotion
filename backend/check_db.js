const mongoose = require('mongoose');
require('dotenv').config();
const Category = require('./models/category');

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("DB Connected");
        
        const categories = await Category.find({});
        console.log(`Found ${categories.length} categories.`);
        categories.forEach(c => console.log(`- ${c.name} (${c._id})`));
        
        process.exit(0);
    } catch(err) {
        console.error(err);
        process.exit(1);
    }
}

dbConnect();
