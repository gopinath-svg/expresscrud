import express from 'express';
import { createUser, deleteUser, getUser, updateUser } from '../controllers/user.controller.js';

const router = express.Router();

router.post("/",createUser);
router.get("/",getUser);
router.put("/:id", updateUser);
router.delete("/:id",deleteUser)

export default router
