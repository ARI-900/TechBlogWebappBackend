const express = require('express');
const router = express.Router();



// Import the controller
const {postComment, getAllComment} = require("../controllers/commentController");


// Defining routes >>>
router.post('/post-comment', postComment);
router.get('/get-comments', getAllComment);


// export routes
module.exports = router;