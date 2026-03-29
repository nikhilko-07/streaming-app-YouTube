import jwt from "jsonwebtoken";
import User from "../models/User.js";

class AuthService {
    generateAccessToken(userId) {
        return jwt.sign({ id: userId }, "mySecret", { expiresIn: "15m" })
    }

    generateRefreshToken(userId) {
        return jwt.sign({ id: userId }, "mySecret", { expiresIn: "7d" })
    }

    async register(data) {
        const { username, name, email, password } = data;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            throw new Error("User already exists");
        }

        const user = await User.create({
            username,
            name,
            email,
            password
        });

        return user;
    }

    async login(data) {
        const { email, password } = data;

        const user = await User.findOne({ email }).select("+password");
        if (!user) {
            throw new Error("User not found");
        }

        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            throw new Error("Invalid password");
        }

        const accessToken = this.generateAccessToken(user._id);
        const refreshToken = this.generateRefreshToken(user._id);

        user.refreshToken = refreshToken;

        await user.save({ validateBeforeSave: false });

        return { user, accessToken, refreshToken };
    }
}

export default new AuthService();