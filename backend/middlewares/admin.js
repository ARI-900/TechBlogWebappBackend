

const isAdmin = (req, res, next) => {
    try {
        if( req.role !== 'admin' ) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized: Only admin can access this route",
            })
        }
        next();
    }
    catch(err) {
        console.log("Error occurred in middleware/admin.js file in isAdmin func");
        console.warn(err.message);
        
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: err.message,
        })
    }
}

module.exports = isAdmin;