import express from "express";
import requireBody from "#middleware/requireBody";
import { createToken } from "#utils/jwt";
import { createUsers } from "#db/queries/users";

const router = express.Router();
export default router;

router.post(
  "/register",
  requireBody(["username", "password"]),
  async (req, res) => {
    const { username, password } = req.body;
    if (!req.body) {
      return res.status(400).json({
        error: "request body is missing required fields: username and password",
      });
    }

    const signUp = await createUsers(username, password);
    const token = createToken({ id: signUp.id });

    res.status(201).send(token);
  }
);
