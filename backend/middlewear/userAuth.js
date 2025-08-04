import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  const {token} = req.cookies; // Safely extract token

  if (!token) {
    return res.status(401).json({ success: false, message: "Not authorized. Please log in again." });
  }

  try {
    const tokenDecoded = jwt.verify(token, process.env.JWT_SECRET);

    if (tokenDecoded.id) {
      // Attach user ID to request for later use
      req.userId = tokenDecoded.id;
      next();
    } else {
      return res.status(401).json({success:false , message:'not authorized login again'});
    }
  } catch (error) {
    return res.status(401).json({ success: false, message: "Token verification failed. Please log in again." });
  }
}

export default userAuth;