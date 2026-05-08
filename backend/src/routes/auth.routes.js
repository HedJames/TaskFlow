import express from "express";

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const router = express.Router();


// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser =
      await prisma.user.findUnique({
        where: {
          username,
        },
      });

    if (existingUser) {
      return res.status(400).json({
        message: "Usuario ya existe",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
      },
    });

    res.json(user);

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});


// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user =
      await prisma.user.findUnique({
        where: {
          username,
        },
      });

    if (!user) {
      return res.status(400).json({
        message: "Usuario no encontrado",
      });
    }

    const validPassword =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!validPassword) {
      return res.status(400).json({
        message: "Password incorrecta",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
      },
      "secretkey",
      {
        expiresIn: "7d",
      }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
      },
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

export default router;