
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function seed() {
  const hash = await bcrypt.hash("password123", 10);

  // Vérifier et insérer les comptes de test fondamentaux du TP2
  const users = [
    {
      name: "Admin Principal",
      email: "admin@ecole.fr",
      password: hash,
      role: "ADMIN",
      filiere: null,
      notes: null,
    },
    {
      name: "Professeur Martin",
      email: "prof@ecole.fr",
      password: hash,
      role: "ENSEIGNANT",
      filiere: "Informatique",
      notes: "Enseignant référent Next.js & Bases de données",
    },
    {
      name: "Etudiant Alice",
      email: "alice@ecole.fr",
      password: hash,
      role: "ETUDIANT",
      filiere: "Génie Logiciel",
      notes: "Note TP1: 18/20",
    },
    {
      name: "Etudiant Bob",
      email: "bob@ecole.fr",
      password: hash,
      role: "ETUDIANT",
      filiere: "Systèmes & Réseaux",
      notes: "Note TP1: 15/20",
    },
  ];

  for (const u of users) {
    const existing = await prisma.user.findUnique({
      where: { email: u.email },
    });

    if (!existing) {
      await prisma.user.create({
        data: {
          ...u,
          surname: "",
        },
      });

      console.log(`Utilisateur créé : ${u.name} (${u.role}) - ${u.email}`);
    } else {
      console.log(`Utilisateur existant : ${u.name} (${u.role})`);
    }
  }
}

seed()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
