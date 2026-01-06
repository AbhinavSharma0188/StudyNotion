require('dotenv').config();

console.log("--- ENV CHECK ---");
console.log(`MAIL_USER: '${process.env.MAIL_USER}'`);
console.log(`MAIL_PASS: '${process.env.MAIL_PASS}'`); // Don't worry, this runs locally for you
console.log("-----------------");

if (process.env.MAIL_USER === 'abhinavsharma3614@gmail.com') {
    console.log("User matches .env file.");
} else {
    console.log("WARNING: MAIL_USER does not match expected value!");
}

if (process.env.MAIL_PASS && process.env.MAIL_PASS.length === 16) {
    console.log("Password length is 16 (correct for App Password).");
} else {
    console.log(`WARNING: Password length is ${process.env.MAIL_PASS ? process.env.MAIL_PASS.length : 0}. Expected 16.`);
}
