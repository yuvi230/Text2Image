import User from '../Models/user.Model.js';
import FormData from 'form-data';
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

export const imageController = async (req, res) => {
   try {
      const prompt = req.body.prompt;
      const userId = req.userId; //

      // Validate input
      if (!userId || !prompt) {
         return res.status(400).json({
            success: false,
            message: "User ID and prompt are required",
         });
      }

      // Wait for user to be fetched
      const user = await User.findById(userId);

      if (!user) {
         return res.status(404).json({
            success: false,
            message: "User not found",
         });
      }

      // Check credits
      if (user.creditBalance <= 0) {
         return res.status(403).json({
            success: false,
            message: "No credits left",
         });
      }

      // Prepare request to external API
      const formData = new FormData();
      formData.append('prompt', prompt);

      const { data } = await axios.post(
         'https://clipdrop-api.co/text-to-image/v1',
         formData,
         {
            headers: {
               'x-api-key': process.env.API_KEY
            },
            responseType: 'arraybuffer',
         }
      );

      // Convert image to base64
      const base64Image = Buffer.from(data, 'binary').toString('base64');
      const resultImage = `data:image/png;base64,${base64Image}`;

      // Decrement credit
      user.creditBalance -= 1;
      await user.save();

      // Respond with image
      res.status(200).json({
         success: true,
         message: "Image generated successfully",
         image: resultImage,
         creditBalance: user.creditBalance,
      });

   } catch (error) {
      console.error("Image Generation Error:", error.message);
      res.status(500).json({
         success: false,
         message: "Internal Server Error",
      });
   }
};
