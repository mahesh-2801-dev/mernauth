import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

import userModel from '../models/usermodel.js'
import transporter from '../config/nodemailer.js'

dotenv.config();

export const register= async (req, res) => {
  const {name, email, password}=req.body; //user will send the data

  if(!name || !email || !password){
    return res.status(400).json({success:false , message:"please provide all fields"});
  }

  try{

    const existinguser = await userModel.findOne({email})
    if(existinguser)
    {
      return res.status(400).json({success:false , message:"user already existed"});
    }

    const hashedPassword = await bcrypt.hash(password, 10); 

    const user=new userModel({name , email , password:hashedPassword});
     await user.save();


     const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

     res.cookie('token',token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        maxAge: 7*24*60*60*1000
     })


      //sending welcome email
      try {
        const mailOptions = {
          from: `"Your App Name" <${process.env.SENDER_MAIL}>`,
          to: email,
          subject: 'Welcome to Our Platform! 🎉',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #4F46E5;">Welcome ${name}!</h2>
              <p>Thank you for creating an account with us.</p>
              <p><strong>Your account details:</strong></p>
              <ul>
                <li>Name: ${name}</li>
                <li>Email: ${email}</li>
              </ul>
              <p>You can now log in and start using our platform.</p>
              <hr>
              <p style="color: #666; font-size: 12px;">
                This is an automated message, please do not reply to this email.
              </p>
            </div>
          `,
          text: `Welcome ${name}! Thank you for creating an account with us. Your account has been created with email: ${email}`
        }
        
        console.log('Attempting to send email to:', email);
        const emailResult = await transporter.sendMail(mailOptions);
        console.log('✅ Welcome email sent successfully:', emailResult.messageId);
      } catch (emailError) {
        console.log('❌ Email sending failed:', emailError.message);
        console.log('Full email error:', emailError);
        // Don't fail the registration if email fails
      }
     
    res.status(201).json({ success:true , message: "Account created successfully", userData: { id: user._id, name: user.name, email: user.email } });

  }catch(error){
    console.log("error in sign process:",error.message);
    return res.status(500).json({ success:false, message: "server error"});
  }
}


export const login = async (req,res)=>{

  const {email,password}=req.body;

  if(!email || !password)
  {
    return res.status(400).json({success:false, message:"email and password required"});
  }


  try {

    const user=await userModel.findOne({email});
    if(!user){
      return res.status(404).json({success:false, message:"invalid email"});
    }

    const isMatch= await bcrypt.compare(password, user.password);
    if(!isMatch){
      return res.status(404).json({success:false, message:"invalid password"});
    }


    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

    res.cookie('token',token, {
       httpOnly: true,
       secure: process.env.NODE_ENV === 'production',
       sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
       maxAge: 7*24*60*60*1000
    })

    return res.json({success:true, message: "Login successful", userData: { id: user._id, name: user.name, email: user.email }});
    
  } catch (error) {
    console.log("error in login process:",error.message);
    return res.status(500).json({success:false, message:"server error"});
  }
}


export const logout= async (req,res)=>{
    try {
      res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict'
      })

      return res.json({success:true, message:"logged out"});
    } catch (error) {
      return res.status(500).json({success:false, message:"server error"});
    }
}

// Add this new endpoint to get user data
export const getUserData = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    return res.json({ success: true, userData: user });
  } catch (error) {
    console.log("error in getUserData:", error.message);
    return res.status(500).json({ success: false, message: "server error" });
  }
}


export const sentverifyotp= async(req,res)=>{
  try {
    
    const user=await userModel.findById(req.userId);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if(user.isaccountverified){
      return res.json({success:true, message:"account already verified"});
    }


    const otp= String(Math.floor(100000+Math.random()* 900000));

    user.verifyotp=otp;
    user.verifyotpexpireat= Date.now()+ 24*60*60*1000

    await user.save();

    const mailOptions={
      from:process.env.SENDER_MAIL,
        to:user.email,
        subject: 'Account verification otp',
        text: `your otp is ${otp}. verify your account using this otp`
    }

    await transporter.sendMail(mailOptions);
    res.json({success:true, message:"verification otp sent on email"});

  } catch (error) {
    return res.json({success:false, message:error.message});
  }
}


export const verifyEmail= async (req,res)=>{
  
  const {otp}=req.body;

  if(!otp){
    return res.json({success:false, message:"missing details"});
  }
try {
  const user=await userModel.findById(req.userId);

  if(!user){
    return res.json({success:false,message:"user not found"});
  }

  if(user.verifyotp===''  || user.verifyotp!==otp){
    return res.json({success:false,message:"invalid otp"});
  }

  if(user.verifyotpexpireat < Date.now()){
    return res.json({success:false,message:"otp expired"});
  }

  user.isaccountverified=true;
  user.verifyotp=''
  user.verifyotpexpireat=0

  await user.save();
  return res.json({success:true,message:"email verified successfully"});


} catch (error) {
  return res.json({success:false, message:error.message});
}
}

export const isAuthenticated= async(req,res)=>{
  try {
    return res.json({success:true});
  } catch (error) {
    return res.json({success:false, message:error.message});
  }
}

//reset password resetotp

export const sendresetotp= async(req,res)=>{

  const {email}= req.body;

  if(!email){
    return res.json({success:false,message:"please provide email"});
  }

  try {
    
    const user=await userModel.findOne({email});
    if(!user){
      return res.json({success:false, message:"user not found"});
    }

    const otp= String(Math.floor(100000+Math.random()* 900000));

    user.resetotp=otp;
    user.resetotpexpireat= Date.now()+ 15*60*1000

    await user.save();

    const mailOptions={
      from:process.env.SENDER_MAIL,
        to:user.email,
        subject: 'reset password otp',
        text: `your otp is ${otp}. reset password with new password your account using this otp`
    }

    await transporter.sendMail(mailOptions);
    res.json({success:true, message:" otp sent to your email"});

  } catch (error) {
    return res.json({success:false,message:error.message});
    
  }
}

export const resetpassword=async(req,res)=>{
  const {email,otp,newpassword}=req.body;

  if(!email || !otp || !newpassword){
    return res.json({success:false, message:"email,otp and newpassword required"});
  }

  try {
    const user=await userModel.findOne({email});

    if(!user){
      return res.json({success:false, message:"user not found"});
    }
    if(user.resetotp==="" || user.resetotp!==otp){
      return res.json({success:false, message:"invalid otp"});
    }
    if(user.resetotpexpireat<Date.now()){
      return res.json({success:false,message:"otp expired"});
    }
    const hashedPassword=await bcrypt.hash(newpassword,10);

    user.password=hashedPassword;
    user.resetotp=''
    user.resetotpexpireat=0;

    await user.save();
    return res.json({success:true, message:"password has been reset successfully"});
    } catch (error) {
    return res.json({success:false,message:error.message});
  }

}