import userModel from '../models/usermodel.js'

// Get user data
export const getUserData = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select('-password -verifyotp -resetotp -verifyotpexpireat -resetotpexpireat');
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    
    return res.json({ 
      success: true, 
      userData: {
        id: user._id,
        name: user.name,
        email: user.email,
        isaccountverified: user.isaccountverified
      }
    });
  } catch (error) {
    console.log("error in getUserData:", error.message);
    return res.status(500).json({ success: false, message: "server error" });
  }
}