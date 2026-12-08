import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import user from "../Model/userModel.js";
import { OAuth2Client } from "google-auth-library";

const googleOAuthClient = new OAuth2Client();
export const userRegister = async (req, res) => {
  try {
    const { userName, password, confirmPassword, email } = req.body;
    if (!userName || !password || !confirmPassword || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ message: "Please enter a valid email address" });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await user.findOne({ $or: [{ userName }, { email: normalizedEmail }] });
    if (existingUser) {
      const field = existingUser.userName === userName ? "userName" : "email";
      return res.status(409).json({ message: `This ${field} already exists` });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const passwordHash = await bcryptjs.hash(password, 10);
    const newUser = await user.create({
      userName,
      email: normalizedEmail,
      password: passwordHash,
    });
    const userData = {
      _id: newUser._id,
      userName: newUser.userName,
      email: newUser.email,
      role: newUser.role,
    };
    return res.status(201).json({ user: userData, message: "Welcome to CodeRoutine" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const normalizedEmail =
      typeof email === "string" ? email.trim().toLowerCase() : "";
    if (!normalizedEmail || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await user.findOne({ email: normalizedEmail });
    if (!existingUser) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcryptjs.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { _id: existingUser._id, userName: existingUser.userName },
      process.env.JWT_SECRET,
      { expiresIn: "12h" }
    );
    // Only return the necessary user details
    const userData = {
      _id: existingUser._id,
      userName: existingUser.userName,
      email: existingUser.email,
      role: existingUser.role,
      isGoogleLogin: existingUser?.isGoogleLogin,
    };
    return res
      .status(200)
      .json({ token, user: userData, message: "Login successful" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;

    if (typeof credential !== "string" || !credential) {
      return res.status(400).json({ message: "Credential is required" });
    }
    if (!process.env.GOOGLE_CLIENT_ID) {
      console.error("GOOGLE_CLIENT_ID is not configured");
      return res.status(500).json({ message: "Google sign-in is not configured" });
    }

    let payload;
    try {
      const ticket = await googleOAuthClient.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch (error) {
      return res.status(401).json({ message: "Google credential is invalid or expired" });
    }

    if (!payload?.email || payload.email_verified !== true) {
      return res.status(401).json({ message: "Google account email is not verified" });
    }

    const { given_name, family_name, picture } = payload;
    const email = payload.email.trim().toLowerCase();
    // Check if the user already exists
    const existingUser = await user.findOne({ email });
    if (existingUser) {
      // If the user exists, return the user data
      const userData = {
        _id: existingUser._id,
        userName: existingUser.userName,
        email: existingUser.email,
        role: existingUser.role,
        profilePicture: existingUser.profile.picture,
        isGoogleLogin: existingUser.isGoogleLogin,
      };
      // Generate a JWT token
      const token = jwt.sign(
        { _id: existingUser._id, userName: existingUser.userName },
        process.env.JWT_SECRET,
        { expiresIn: "12h" }
      );
      // Return the user data and the JWT token
      return res
        .status(200)
        .json({ token, user: userData, message: "Login successful" });
    }
    // If the user doesn't exist, create a new user
    const newUser = await user.create({
      userName: email,
      email,
      profile: {
        picture,
        firstName: given_name || email.split("@")[0],
        lastName: family_name || "User",
      },
      isGoogleLogin: true,
    });
    // Return the new user data
    const userData = {
      _id: newUser._id,
      userName: newUser.userName,
      email: newUser.email,
      role: newUser.role,
      profilePicture: newUser.profile.picture,
      isGoogleLogin: newUser.isGoogleLogin,
    };
    // Generate a JWT token
    const token = jwt.sign(
      { _id: newUser._id, userName: newUser.userName },
      process.env.JWT_SECRET,
      { expiresIn: "12h" }
    );
    // Return the new user data and the JWT token
    return res
      .status(201)
      .json({ token, user: userData, message: "Welcome to CodeRoutine" });
  } catch (error) {
    console.error("Error verifying token:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const userUpdateProfile = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      collegeName,
      companyName,
      website,
      socialAddresses,
      languages,
      skills,
      status,
      newPassword,
    } = req.body;

    const updatedData = {
      "profile.firstName": firstName,
      "profile.lastName": lastName,
      "profile.collegeName": collegeName,
      "profile.companyName": companyName,
      "profile.website": website,
      "profile.socialAddresses": socialAddresses,
      "profile.languages": languages,
      "profile.skills": skills,
      "profile.status": status,
    };

    if (newPassword) {
      const passwordHash = await bcryptjs.hash(newPassword, 10);
      updatedData.password = passwordHash;
    }

    const updatedUser = await user.findByIdAndUpdate(
      req.id,
      { $set: updatedData },
      { new: true, runValidators: true }
    );

    return res
      .status(200)
      .json({ user: updatedUser, message: "Profile updated successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const getUserByUserName = async (req, res) => {
  try {
    const { userName } = req.params;

    if (!userName) {
      return res.status(400).json({ message: "Username is required" });
    }

    const existingUser = await user.findOne({ userName });

    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const { password, ...userData } = existingUser._doc;

    return res.status(200).json({ user: userData });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
