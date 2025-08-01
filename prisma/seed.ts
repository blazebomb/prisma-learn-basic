import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function seed() {
  await prisma.user.createMany({
    data: [
      { name: "ashish", email: "ashish@gmail.com", age: 25, isMarried: false, nationality: "Indian" },
      { name: "ashish2", email: "ashish2@gmail.com", age: 30, isMarried: true, nationality: "Indian" },
      { name: "ashish3", email: "ashish3@gmail.com", age: 30, isMarried: true, nationality: "Indian" },
      { name: "ravi", email: "ravi@gmail.com", age: 28, isMarried: false, nationality: "Indian" },
      { name: "john", email: "john@gmail.com", age: 35, isMarried: true, nationality: "American" },
      { name: "emily", email: "emily@gmail.com", age: 26, isMarried: false, nationality: "Canadian" },
      { name: "maria", email: "maria@gmail.com", age: 31, isMarried: true, nationality: "Spanish" },
      { name: "li", email: "li@gmail.com", age: 22, isMarried: false, nationality: "Chinese" },
      { name: "amir", email: "amir@gmail.com", age: 29, isMarried: true, nationality: "Iranian" },
      { name: "sara", email: "sara@gmail.com", age: 24, isMarried: false, nationality: "Brazilian" }
    ],
    skipDuplicates: true // Optional: avoids crashing if email already exists
  })
}

seed().then(() => prisma.$disconnect())
