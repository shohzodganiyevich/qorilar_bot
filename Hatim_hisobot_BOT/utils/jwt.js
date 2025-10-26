import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

class JwtService {
  constructor(secretKey, expiresIn) {
    this.secretKey = secretKey;
    this.expiresIn = expiresIn;
  }

  generateToken(payload) {
    const token = jwt.sign(payload, this.secretKey, {
      expiresIn: this.expiresIn,
    });
    return token;
  }

  async verifyToken(token) {
    try {
      return jwt.verify(token, this.secretKey);
    } catch (error) {
      throw new Error("Invalid or expired token");
    }
  }
}

export const jwtService = new JwtService(
  process.env.JWT_SECRET_KEY,
  process.env.JWT_EXPIRES_IN
);
