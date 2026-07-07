const jwt = require('jsonwebtoken');
require("dotenv").config();

const verifyToken = (req, res, next) => {
    try {
        const token = req.cookies.token;

        if(!token) {
            return res.status(401).json({
                success: false,
                message: "Token is not provided",
                value: null,
            })
        }

        // if token is present i have to  varify based the secret key
        const jwt_payload = jwt.verify(token, process.env.JWT_SECRET_KEY);

        console.log("jwt payload: ", jwt_payload);
        console.log("user id:", jwt_payload.userId);

        if(!jwt_payload.userId) {
            return res.status(401).json({
                success: false,
                message: "userId is not provided",
                value: null,
            })
        }

        req.userId = jwt_payload.userId;
        req.role = jwt_payload.role;
        req.email = jwt_payload.email;

        // console.error(userId, "and", role);
        next();
    }
    catch(err) {
        console.log("Error occured into the verifyToken.js file");
        console.warn(err.message);

        res.status(401).json({
            success: false,
            message: "Token is not valid",
            value: null,
        })
    }
} 

module.exports = verifyToken;