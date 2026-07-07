const mongoose = require('mongoose');
require("dotenv").config();


const dbConnection = () => {
    mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
        console.log("Database connection established successfully");
    })
    .catch((err) => {
        console.error("Error connecting to the database");
        console.error(err.message);
        process.exit(1);   // Exit the application with an error
    })
}

module.exports = dbConnection;