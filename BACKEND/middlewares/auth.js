import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const authUser = async (req, res, next) => {
   try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith("Bearer ")) {
         return res.status(401).json({
            success: false,
            message: "Authorization token missing or invalid",
         });
      }

      const token = authHeader.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (!decoded || !decoded.id) {
         return res.status(403).json({
            success: false,
            message: "Not authorized",
         });
      }

      req.userId = decoded.id; // 🔑 Pass userId forward
      next();

   } catch (error) {
      console.error("Auth Middleware Error:", error.message);
      return res.status(500).json({
         success: false,
         message: "Internal Server Error",
      });
   }
};

export { authUser };
