const UserProfile = require('../models/UserProfile');

// 1. නව User Profile එකක් create කරනවා
const createProfile = async (req, res) => {
    try {
        const { userId, name, email } = req.body;

        // Check කරනවා profile එක දැනටමත් තියෙනවද කියලා
        const existingProfile = await UserProfile.findOne({ 
            where: { user_id: userId } 
        });
        
        if (existingProfile) {
            return res.status(400).json({
                success: false,
                message: 'Profile already exists'
            });
        }

        // අලුත් profile එක create කරනවා
        const profile = await UserProfile.create({
            user_id: userId,
            name,
            email
        });

        res.status(201).json({
            success: true,
            message: 'Profile created successfully',
            data: profile
        });
    } catch (error) {
        console.error('Create profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create user profile',
            error: error.message
        });
    }
};

// 2. User Profile එකක් get කරනවා (User ID එකෙන්)
const getProfile = async (req, res) => {
    try {
        const { userId } = req.params;
        
        const profile = await UserProfile.findOne({
            where: { user_id: userId },
            attributes: ['user_id', 'name', 'email', 'created_at', 'updated_at']
        });

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: 'User profile not found'
            });
        }

        res.json({
            success: true,
            data: profile
        });
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch user profile'
        });
    }
};

// 3. User Profile එක update කරනවා
const updateProfile = async (req, res) => {
    try {
        const { userId, name } = req.body;

        const profile = await UserProfile.findOne({ 
            where: { user_id: userId } 
        });
        
        if (!profile) {
            return res.status(404).json({
                success: false,
                message: 'User profile not found'
            });
        }

        // Profile එක update කරනවා
        await profile.update({ 
            name, 
            updated_at: new Date() 
        });

        res.json({
            success: true,
            message: 'Profile updated successfully',
            data: profile
        });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update user profile'
        });
    }
};

// 4. All User Profiles එක get කරනවා (Admin feature)
const getAllProfiles = async (req, res) => {
    try {
        const profiles = await UserProfile.findAll({
            attributes: ['user_id', 'name', 'email', 'created_at'],
            order: [['created_at', 'DESC']]  // අලුත්ම එක පළමුවෙන්
        });
        
        res.json({
            success: true,
            count: profiles.length,
            data: profiles
        });
    } catch (error) {
        console.error('Get all profiles error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch profiles'
        });
    }
};

// 5. User Profile එක delete කරනවා
const deleteProfile = async (req, res) => {
    try {
        const { userId } = req.params;
        
        const profile = await UserProfile.findOne({
            where: { user_id: userId }
        });
        
        if (!profile) {
            return res.status(404).json({
                success: false,
                message: 'User profile not found'
            });
        }
        
        await profile.destroy();
        
        res.json({
            success: true,
            message: 'Profile deleted successfully'
        });
    } catch (error) {
        console.error('Delete profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete profile'
        });
    }
};

module.exports = { 
    createProfile, 
    getProfile, 
    updateProfile, 
    getAllProfiles,
    deleteProfile 
};