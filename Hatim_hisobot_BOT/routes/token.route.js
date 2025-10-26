import express from "express";
import { createToken, deleteToken, getAll, getOneById, getOneByToken, updateToken } from "../controllers/token.controller.js";


const router = express.Router();

router.get("/", getAll);
router.get("/:id", getOneById);
router.get("/by/:token", getOneByToken);
router.post("/", createToken);
router.patch("/:id", updateToken);
router.delete("/:id", deleteToken);

export default router;
