// controllers/profileController.js
const Profile = require('../Profile');

const updateProfile = async (req, res) => {
  try {
    await Profile.update(req.user.id, req.body);
    res.status(200).json({ message: 'Profile updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const profile = await Profile.findByUserId(req.params.userId);
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { updateProfile, getProfile };
