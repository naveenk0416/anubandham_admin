const Profile = require('../models/Profile');

// @desc    Create a new profile (bride/groom)
// @route   POST /api/profiles
// @access  Private (usually, but requirements didn't specify auth for this, but I'll assume they need to be logged in to create a profile)
const createProfile = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            gender,
            dateOfBirth,
            religion,
            motherTongue,
            caste,
            height,
            education,
            occupation,
            city,
            country,
            aboutMe
        } = req.body;

        const profile = new Profile({
            createdBy: req.user._id, // Assuming auth middleware adds user to req
            firstName,
            lastName,
            gender,
            dateOfBirth,
            religion,
            motherTongue,
            caste,
            height,
            education,
            occupation,
            city,
            country,
            aboutMe
        });

        const createdProfile = await profile.save();
        res.status(201).json(createdProfile);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    createProfile,
};
