const express = require('express');
const router = express.Router();
const verifyToken = require("../middlewares/verifyToken");
const isAdmin = require('../middlewares/admin');


// Import controllers >>>
const {getAllPosts, createPost, getPostById, updatePost, deletePost, relatedPosts} = require("../controllers/blogController");


// Defining Routes >>>
router.post('/create-post', verifyToken, isAdmin, createPost);
router.get('/get-all-posts', getAllPosts);
router.get('/get-post/:id', getPostById);
router.put('/update-post/:id',isAdmin, updatePost);
router.delete('/delete-post/:id',isAdmin, deletePost);
router.get('/related-posts/:id', relatedPosts);


// export router >>>
module.exports = router;