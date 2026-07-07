const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
})

userSchema.pre('save', async function (next) {
    const user = this;

    if(!user.isModified('password')) {
        return next();
    }

    const hashPassword = await bcrypt.hash(user.password, 10);
    user.password = hashPassword;
    next();
})


userSchema.methods.comparePassword = async function (candidatePassword) {
    const isPasswordValid = await bcrypt.compare(candidatePassword, this.password);
    return isPasswordValid;
}


module.exports = mongoose.model('User', userSchema);