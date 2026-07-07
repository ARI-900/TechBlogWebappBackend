const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);



const express = require('express');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser')
const bodyParser = require('body-parser')
require("dotenv").config();


//  token under -> id email and role para hua hai

// Adding Port >>>
const PORT = process.env.PORT || 5000 || 8000;


// Middleware Setup >>> 
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.json({limit: '10mb'}));
app.use(bodyParser.urlencoded({limit: '10mb', extended: true}));

app.use(cors({
    origin: ["http://localhost:5173"],
    credentials: true,
}));


// routes importing >>>
const blogRoute = require("./routes/blogRoute");
const commentRoute = require("./routes/commentRoute");
const userRoute = require("./routes/userRoute");



// Route Configuration >>>
app.use('/api/v1/blogs', blogRoute);
app.use('/api/v1/comments', commentRoute);
app.use('/api/v1/users', userRoute);




// Connect to the Database >>>
const dbConnection = require("./config/Database");
dbConnection();




// Create dummy routes >>>
app.get("/", (req, res) => {
    res.send("<p>This is a dummy routes</p>");
})



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})