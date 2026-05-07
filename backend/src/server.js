import express from "express";
import cors from "cors";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const app = express();

app.use(cors());
app.use(express.json());


// TEST
app.get("/", (req, res) => {
  res.json({
    message: "Backend funcionando 🚀",
  });
});


// GET TASKS
app.get("/tasks", async (req, res) => {
  const tasks = await prisma.task.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  res.json(tasks);
});


// CREATE TASK
app.post("/tasks", async (req, res) => {
  const { text } = req.body;

  const newTask = await prisma.task.create({
    data: {
      text,
    },
  });

  res.json(newTask);
});


// TOGGLE TASK
app.put("/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);

  const task = await prisma.task.findUnique({
    where: { id },
  });

  const updatedTask = await prisma.task.update({
    where: { id },
    data: {
      done: !task.done,
    },
  });

  res.json(updatedTask);
});


// DELETE TASK
app.delete("/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);

  await prisma.task.delete({
    where: { id },
  });

  res.json({
    message: "Task deleted",
  });
});


app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});