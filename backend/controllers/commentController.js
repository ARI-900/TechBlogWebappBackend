const Comment = require("../models/CommentModel");
const Blog = require("../models/BlogModel");
const User = require("../models/UserModel");



// post comment
exports.postComment = async (req, res) => {
    try {
        const { comment, postId, creator } = req.body;

        // validation 
        if(!comment || !postId || !creator) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            })
        }

        const isBlogValid = await Blog.findById(postId);
        if(!isBlogValid) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
            })
        }

        // create a new comment
        const newComment = await Comment.create({
            creator,
            comment,
            postId,
        })
        
        res.status(201).json({
            success: true,
            message: "Comment created successfully",
            comment: newComment,
        })

    }
    catch(err) {
        console.warn("Error in commentController of postComment");
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to create a comment",
            error: err.message,
        })
    }
}


// get all comment 
exports.getAllComment = async (req, res) => {
    try {
        
        const totalComment = await Comment.countDocuments({});

        const comments = await Comment.find().populate("creator").sort({ createdAt: -1 });
        

        res.status(200).json({
            success: true,
            message: "Comments fetched successfully",
            totalComment: totalComment,
            comment: comments,
        })
    }
    catch(err) {
        console.warn("Error in commentController of getAllComment");
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to send a comment",
            error: err.message,
        })
    }
}




// update comment (future scope)
exports.updateComment = async (req, res) => {
    try {

    }
    catch(err) {
        console.warn("Error in commentController of getAllComment");
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to send a comment",
            error: err.message,
        })
    }
}




// delete comment (future scope)
exports.deleteComment = async (req, res) => {
    try {

    }
    catch(err) {
        
    }
}
