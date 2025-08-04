import express from 'express';

import {register, login, logout, sentverifyotp, verifyEmail, isAuthenticated, sendresetotp, resetpassword} from '../controller/authcontrol.js'
import {getUserData} from '../controller/userController.js'
import userAuth from '../middlewear/userAuth.js';

const router=express.Router();

router.post("/login" , login);
router.post("/register", register);
router.post("/logout" , logout);
router.post("/send-verify-otp", userAuth, sentverifyotp);
router.post("/verify-account" ,userAuth, verifyEmail);
router.get("/is-auth" ,userAuth, isAuthenticated); // Changed from POST to GET
router.post("/send-reset-otp" ,sendresetotp);
router.post("/reset-password" , resetpassword);

router.get("/data", userAuth, getUserData);
  

export default router;