const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
        required: true
    },
    dateOfBirth: {
        type: Date,
        required: true
    },
    religion: {
        type: String,
        required: true
    },
    motherTongue: {
        type: String,
        required: true
    },
    caste: {
        type: String
    },
    height: {
        type: Number, // in cm
        required: true
    },
    education: {
        type: String
    },
    occupation: {
        type: String
    },
    city: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    aboutMe: {
        type: String
    }
}, {
    timestamps: true
});

const Profile = mongoose.model('Profile', profileSchema);

module.exports = Profile;
