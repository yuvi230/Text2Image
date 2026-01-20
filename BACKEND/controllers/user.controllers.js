import User from '../Models/user.Model.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config();

// sign up controllers

const signUpController = async (req, res) => {
   try {
      const { name, email, password } = req.body;

      // 1. Validate input
      if (!name || !email || !password) {
         return res.status(400).json({
            success: false,
            message: "Please fill all fields",
         });
      }

      // 2. Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
         return res.status(409).json({
            success: false,
            message: "User already exists",
         });
      }

      // 3. Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);

      // 4. Create user in DB
      const user = await User.create({
         name,
         email,
         password: hashedPassword,
         creditBalance:5
      });

      // 5. Generate JWT token
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

      // 6. Respond to client
      res.status(201).json({
         success: true,
         message: "User registered successfully",
         token,
         user: {
            id: user._id,
            name: user.name,
            email: user.email,
         },
      });

   } catch (err) {
      console.error("Signup Error:", err);
      res.status(500).json({
         success: false,
         message: "Internal server error",
      });
   }
};

// Login controllers

const loginController = async (req, res) => {
   try {
      const { email, password } = req.body;

      // 1. Validate input
      if (!email || !password) {
         return res.status(400).json({
            success: false,
            message: "Please provide email and password",
         });
      }

      // 2. Check if user exists
      const user = await User.findOne({ email });
      if (!user) {
         return res.status(403).json({
            success: false,
            message: "No such user exists",
         });
      }

      // 3. Compare passwords
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
         return res.status(401).json({
            success: false,
            message: "Incorrect email or password",
         });
      }

      // 4. Generate JWT token
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

      // 5. Send success response
      res.status(200).json({
         success: true,
         message: "Logged in successfully",
         token,
         user: {
            id: user._id,
            name: user.name,
            email: user.email,
         },
      });

   } catch (err) {
      console.error("Login Error:", err);
      res.status(500).json({
         success: false,
         message: "Internal server error",
      });
   }
};

// credit Balance controllers

const userCredits = async (req, res) => {
   try {
      const userId = req.userId; // ✅ Comes from auth middleware

      const user = await User.findById(userId); // ✅ Await this
      if (!user) {
         return res.status(404).json({ success: false, message: "User not found" });
      }

      res.json({
         success: true,
         credits: user.creditBalance,
         user: { name: user.name }
      });

   } catch (error) {
      console.log("userCredits Error:", error.message);
      res.status(500).json({ success: false, message: "Internal Server Error" });
   }
};


export {signUpController,loginController,userCredits}