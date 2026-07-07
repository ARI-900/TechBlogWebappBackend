const User = require("../models/UserModel");
require("dotenv").config();
const generateToken = require("../middlewares/generateToken");


// sign-up / register
exports.register = async (req, res) => {
    try {
        const {username, email, password} = req.body;

        // validation
        if(!username ||!email ||!password) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields",
            })
        }
        
        // Check if user already exists
        const isUserPresent = await User.findOne({email:email});
        console.log(isUserPresent);

        if(isUserPresent) {
            return res.status(400).json({
                success: false,
                message: "User already exists with this email",
            })
        }

        // Create a new user
        const newUser = new User({
            username,
            email,
            password,
        })

        newUser.save();

        res.status(200).json({
            success: true,
            message: "User registered successfully",
            user: newUser,
        })        

    }
    catch(err) {
        console.log("Error occured in user controller -> register user");
        console.warn(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to register user",
            error: err.message,
        })
    }
}



// log-in
exports.login = async (req, res) => {
    try {
        const {email, password} = req.body;

        // validation
        if(!email ||!password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            })
        }

        // Check if user exists >>>
        const user = await User.findOne({email: email});

        if(!user) {
            return res.status(404).json({
                success: false,
                message: "User not found with this email / register kar kai aou",
            })
        }
        
        // Check if password is correct >>>
        const isPasswordCorrect = await user.comparePassword(password);

        if(!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Incorrect password",
            })
        }

        // Generate JWT token
        const token = await generateToken(email, user._id, user.role);

        const options = {
            expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            httpOnly: true,
            secure: true, // set to true for https
        }

        res.cookie('token', token, options).status(200).json({ 
            success: true,
            message: 'Logged in successfully',
            token: token, 
            user: {
                _id: user._id,
                email: user.email,
                username: user.username,
                role: user.role,
                token: token,
            }
        });
    }
    catch(err) {
        console.log("Error occured in user controller -> login user");
        console.warn(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to login user",
            error: err.message,
        })
    }
}

// log-out
exports.logout = async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({
            success: true,
            message: "Logged out successfully",
        });
    }
    catch(err) {
        console.log("Error occured in user controller -> logout user");
        console.warn(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to logout user",
            error: err.message,
        })
    }
}


// get all user
exports.getAllUsers = async (req, res) => {
    try {
        const allUsers = await User.find({}, '_id username email role');
        
        if(!allUsers) {
            return res.status(404).json({
                success: false,
                message: "No users found",
            })
        }

        res.status(200).json({
            success: true,
            message: "All users fetched successfully",
            users: allUsers,
        })
    }
    catch(err) {
        console.log("Error occured in user controller -> get all user");
        console.warn(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to get all users",
            error: err.message,
        })
    }
}


// get user by id

exports.getUserById = async (req, res) => {
    try {
        const {id} = req.params;
        if(!id) {
            return res.status(400).json({
                success: false,
                message: "User id is required",
            })
        }

        // check does user exist
        const user = await User.findById(id);

        if(!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            })
        }

        return res.status(200).json({
            success: true,
            message: "User fetched successfully",
            user,
        })
    }   
    catch(err) {
        console.log("Error occured in user controller -> get user by id");
        console.warn(err.message);
    }
}


// delete user account
exports.deleteUserAccount = async (req, res) => {
    try {
        // TODO: if i delete an account does the associated comment wil automatically delete or not >>>
        const {id} = req.params;

        // validation check
        if(!id) {
            return res.status(400).json({
                success: false,
                message: "User id is required",
            })
        }

        // check does user exist
        const user = await User.findById(id);

        if(!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            })
        }

        // delete user
        await User.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "User account deleted successfully",
        })
    }
    catch(err) {
        console.log("Error occured in user controller -> delete user account");
        console.warn(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete user account",
            error: err.message,
        })
    }
}


// update user role
exports.updateUserRole = async (req, res) => {
    try {
        const {id} = req.params;
        const {role} = req.body;

        // validation check
        if(!id ||!role) {
            return res.status(400).json({
                success: false,
                message: "Id and role are required",
            })
        }

        // update user role
        const userRole =  await User.findByIdAndUpdate(id, { role }, { new: true });

        if(!userRole) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            })
        }

        res.status(200).json({
            success: true,
            message: "User role updated successfully",
            user: userRole,
        })
    }   
    catch(err) {
        console.log("Error occured in user controller -> update user role");
        console.warn(err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to update user role",
            error: err.message,
        })
    }
}
