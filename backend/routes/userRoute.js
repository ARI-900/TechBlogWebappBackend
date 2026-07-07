const express = require('express');
const router = express.Router();




// Import the controller
const {register, getAllUsers, deleteUserAccount, updateUserRole, login, logout, getUserById} = require("../controllers/UserController");


// Defining routes >>>
router.post('/user-register', register);
router.post('/user-login', login);
router.post('/user-logout', logout);
router.get('/get-all-user', getAllUsers);
router.delete('/delete-account/:id', deleteUserAccount);
router.put('/update-role/:id', updateUserRole);
router.get('/get-user-id/:id', getUserById);

// export routes
module.exports = router;