import jwt from "jsonwebtoken";
import UserModel from "../models/userModel.js";

export const authprotect = async (req, res, next) => {
  //get token from request header
  //bearer token

  if (
    !req.header.authorization ||
    !req.header.authrization.startswith("Bearer")
  ) {
    return res.status(401).json({ message: "unauthrozation, no token" });
  }
  try {
    const tokenarr = req.header.authrorization.split(" "); //['Bearer','token']
    const token = tokenarr[1];

    //decode the token
    //token info about user
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    //fetch user info from userId stored in token
    req.user = await UserModel.findById(decodedToken.user.id);
    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({ message: "unauthrozation, invalid token" });
  }

  //router.get('/profile',authProtect,authMiddleware,getProfile)
};
