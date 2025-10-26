import { Token } from "../schemas/tokens.schema.js";
import { jwtService } from "../utils/jwt.js";

export async function getAll(req, res) {
  try {
    const tokens = await Token.find();
    res.json(tokens);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

export async function getOneById(req, res) {
  try {
    const { id } = req.params;
    const token = await Token.findById(id);

    if (!token) {
      return res.status(404).json({ message: "Token not found" });
    }

    res.json(token);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

export async function getOneByToken(req, res) {
  try {
    const { token } = req.params;
    const data = await Token.findOne({ token });

    if (!data) {
      return res.status(404).json({ message: "Token not found" });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

export async function createToken(req, res) {
  try {
    const { created_by } = req.body;
    const token = jwtService.generateToken({ created_by });

    const newToken = await Token.create({
      token,
    });

    res.status(201).json(newToken);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating token", error: error.message });
  }
}

export async function updateToken(req, res) {
  try {
    const { id } = req.params;
    const { is_active } = req.body; 

    const updated = await Token.findByIdAndUpdate(
      id,
      { is_active },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Token not found" });
    }

    res.json({
      message: "Token updated successfully",
      token: updated,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating token",
      error: error.message,
    });
  }
}

export async function deleteToken(req, res) {
  try {
    const { id } = req.params;
    const deleted = await Token.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Token not found" });
    }

    res.json({ message: "Token deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting token",
      error: error.message,
    });
  }
}
