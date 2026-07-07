const jwt = require("jsonwebtoken");
require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET_KEY;


const generateToken = async (email, userId, role) => {
    try {
        const payload = {
            userId,
            email,
            role,
        }
        console.log("JWT TOKEN payload: ", payload);

        const token = jwt.sign(payload, JWT_SECRET, {
            expiresIn: "2h",
        })

        return token;
    }
    catch(err) {
        console.error("Error generating token");
        console.error(err.message);
        return null;
    }
}

module.exports = generateToken;