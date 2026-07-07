const Blog = require("../models/BlogModel");
const Comment = require("../models/CommentModel");


// Create Post Routes >>> (protected - admin can create a post)
exports.createPost = async (req, res) => {
    try {
        const {title, description, content, coverImg, category, rating} = req.body;

        // Check for validation >>>
        if( !title || !description || !content || !coverImg || !category || ! rating) {
            return res.status(400).json({
                success: false,
                message: "all fields are required",
            });
        }
        
        const author = req.userId;
        console.warn("blogcontroller -> author id: ", author);

        // create a new post
        const newPost = await Blog.create({
            title,
            description,
            content,
            coverImg,
            category,
            author,
            rating,
        })

        res.status(201).json({
            success: true,
            message: "Post created successfully",
            data: newPost,
        });
    }
    catch(err) {
        console.warn("Error in blogController of createPost");
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to create post",
            error: err.message,
        })
        
    }
}


// Get All Posts Routes >>>
exports.getAllPosts = async (req, res) => {
    try {

        const {search, category, location} = req.query;
        // console.log(search);

        let query = {};     // an empty object`
        
        if(search) {
            query = {
                ...query,
                $or: [
                    {title: { $regex: search, $options: 'i' }},
                    {content: { $regex: search, $options: 'i' }},
                ]
            };
        }

        if(category) {
            query = {
                ...query,
                category: category
            }
        }

        if(location) {
            query = {
                ...query,
                location,
            }
        }

        const posts =  await Blog.find(query).populate('author', '_id email role').sort({createdAt: -1});         // new post comes first 
        // console.log(posts);

        res.status(201).send(posts);
    }
    catch(err) {
        console.warn("Error in blogController of getAllPosts");
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to get all post",
            error: err.message,
        })
    }
}



// get post by id >>>
exports.getPostById = async (req, res) => {
    try {
        const postId = req.params.id;
        // console.warn(postId);

        if(!postId) {
            return res.status(400).json({
                success: false,
                message: "Post id is required",
            });
        }

        const comments = await Comment.find({ postId }).populate('creator', 'username email');
        
        const post = await Blog.findById(postId); // TODO: add username and email from user model using Blog->author >>>>
        console.warn("post by id: ")
        // console.log(post)

        res.status(201).json({
            success: true,
            message: "Post fetched successfully",
            post: post,
            comments: comments,
        })
    }
    catch(err) {
        console.warn("Error in blogController of getPostById");
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to get post by id",
            error: err.message,
        })
    }
}




// Update a post >>>
exports.updatePost = async (req, res) => {
    try {
        const postId = req.params.id;

        if(!postId) {
            return res.status(400).json({
                success: false,
                message: "Post id is required",
            });
        }

        const { title, description, content, coverImg, category, author, rating } = req.body;

        if( !title || !description || !content || !coverImg || !category || !author || !rating ) {
            return res.status(400).json({
                success: false,
                message: "all fields are required",
            });
        }


        const updatedPost = await Blog.findByIdAndUpdate(postId, {
            title,
            description,
            content,
            coverImg,
            category,
            author,
            rating,
        },
        { new: true } );    

        if( !updatedPost ) {
            return res.status(404).json({
                success: false,
                message: "Error occurred while updating",
            });
        }

        res.status(201).json({
            success: true,
            message: "Post updated successfully",
            post: updatedPost,
        });
    }
    catch(err) {
        console.warn("Error in blogController of updatePost");
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to update post",
            error: err.message,
        })
    }
}



// deleted a post also deleted the related post comments >>>
exports.deletePost = async (req, res) => {
    try {

        const postId = req.params.id;

        if(!postId) {
            return res.status(400).json({
                success: false,
                message: "Post id is required",
            });
        }
        
        await Comment.deleteMany({postId: postId}); // Delete all associated comment of specific blog-post
        const deletedPost = await Blog.findByIdAndDelete(postId); 

        if(!deletedPost) {
            return res.status(404).json({
                success: false,
                message: "Post not found",
            });
        }

        res.status(201).json({
            success: true,
            message: "Post deleted successfully",
            deletedPost: deletedPost,
        });

    }
    catch(err) {
        console.warn("Error in blogController of deletePost");
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete post",
            error: err.message,
        })
    }
}


exports.relatedPosts = async (req, res) => {
    try {
        const {id} = req.params;

        if(!id) {
            return res.status(400).json({
                success: false,
                message: "Post id is required",
            })
        }

        const blog = await Blog.findById(id);

        if(!blog) {
            return res.status(404).json({
                success: false,
                message: "Post not found",
            })
        }

        // find related blogs based on the keys where keys are basically [each word in blog->title]
        const titleRegex = new RegExp(blog.title.split(' ').join('|'), 'i');
        // console.log(titleRegex);

        let relatedPosts = {
            _id: { $ne: blog._id },
            $or: [
                {title: { $regex: titleRegex } }, 
                { category: blog.category },
            ]
        }


        const relatedPostsData = await Blog.find(relatedPosts);

        res.status(200).json({
            success: true,
            message: "Related posts fetched successfully",
            relatedPosts: relatedPostsData,  
        })
    }
    catch(err) {
        console.warn("Error in blogController of relatedPosts");
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch related posts",
            error: err.message,
        })
    }
}