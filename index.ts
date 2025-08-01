// index.ts
import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
const PORT = 3000;
const prisma = new PrismaClient();
app.use(express.json()); // Middleware to parse JSON bodies

app.get("/", (req, res) => {
  res.send("Hello, TypeScript + Express!");
});

app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany();
  const marriedUsers = await prisma.user.findMany({ where: { isMarried: true, }, });
  const youngUsers = await prisma.user.findMany({ where: { age: { lt: 25, }, }, });
  const adultUsers = await prisma.user.findMany({
    where: { OR: [ { age: { gte: 25, lt: 35, }, }, { nationality: "Indian" }, ] }, });

  res.json({
    users, marriedUsers, youngUsers, adultUsers,
  });
});

app.put("/users", async (req, res) => {
  const updatedUser = await prisma.user.update({
    where: { email: "amir@gmail.com" }, data: { age: 35, isMarried: false },
  });

  res.json(updatedUser);
});

app.delete("/users", async (req, res) => {
  const deletedUser = await prisma.user.delete({where: { email: "amir@gmail.com" }, });
  res.json({message:"User deleted successfully", deletedUser});})

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

