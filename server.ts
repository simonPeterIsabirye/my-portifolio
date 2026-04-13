import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import Database from "better-sqlite3";
import multer from "multer";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("portfolio.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT,
    role TEXT,
    bio TEXT,
    github TEXT,
    linkedin TEXT,
    hero_video TEXT
  );

  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    icon TEXT
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    category TEXT,
    image TEXT,
    description TEXT,
    tags TEXT,
    github TEXT,
    link TEXT
  );
`);

// Seed initial data if empty
const settingsCount = db.prepare("SELECT COUNT(*) as count FROM settings").get() as { count: number };
if (settingsCount.count === 0) {
  db.prepare(`
    INSERT INTO settings (id, name, role, bio, github, linkedin, hero_video)
    VALUES (1, 'Simon Peter Isabirye', 'Full-Stack Developer & AI Engineer', 
    'Crafting advanced digital experiences through code and intelligence.', 
    'https://github.com', 'https://linkedin.com', 'https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-background-with-blue-lines-31745-large.mp4')
  `).run();

  const services = [
    { title: "Web Coding", description: "Building immersive, high-performance web applications.", icon: "Code2" },
    { title: "AI Engineering", description: "Integrating advanced LLMs and machine learning models.", icon: "BrainCircuit" },
    { title: "Software Development", description: "Architecting scalable, maintainable software solutions.", icon: "Cpu" }
  ];
  const insertService = db.prepare("INSERT INTO services (title, description, icon) VALUES (?, ?, ?)");
  services.forEach(s => insertService.run(s.title, s.description, s.icon));

  const projects = [
    { title: "Neural Nexus", category: "AI Engineering", image: "https://picsum.photos/seed/neural/1200/800", description: "A decentralized AI processing network.", tags: JSON.stringify(["React", "Python"]), github: "https://github.com", link: "https://example.com" }
  ];
  const insertProject = db.prepare("INSERT INTO projects (title, category, image, description, tags, github, link) VALUES (?, ?, ?, ?, ?, ?, ?)");
  projects.forEach(p => insertProject.run(p.title, p.category, p.image, p.description, p.tags, p.github, p.link));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use("/uploads", express.static(path.join(__dirname, "uploads")));

  // Ensure uploads directory exists
  if (!fs.existsSync(path.join(__dirname, "uploads"))) {
    fs.mkdirSync(path.join(__dirname, "uploads"));
  }

  // Multer setup
  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
  });
  const upload = multer({ storage });

  // Auth Middleware
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
      req.user = decoded;
      next();
    } catch (e) {
      res.status(401).json({ error: "Invalid token" });
    }
  };

  // API Routes
  app.post("/api/login", (req, res) => {
    const { password } = req.body;
    if (password === (process.env.ADMIN_PASSWORD || "admin")) {
      const token = jwt.sign({ admin: true }, process.env.JWT_SECRET || "secret", { expiresIn: "1d" });
      res.json({ token });
    } else {
      res.status(401).json({ error: "Invalid password" });
    }
  });

  app.get("/api/portfolio", (req, res) => {
    const settings = db.prepare("SELECT * FROM settings WHERE id = 1").get();
    const services = db.prepare("SELECT * FROM services").all();
    const projects = db.prepare("SELECT * FROM projects").all().map((p: any) => ({
      ...p,
      tags: JSON.parse(p.tags || "[]")
    }));
    res.json({ settings, services, projects });
  });

  app.post("/api/settings", authenticate, (req, res) => {
    const { name, role, bio, github, linkedin, hero_video } = req.body;
    db.prepare(`
      UPDATE settings SET name = ?, role = ?, bio = ?, github = ?, linkedin = ?, hero_video = ?
      WHERE id = 1
    `).run(name, role, bio, github, linkedin, hero_video);
    res.json({ success: true });
  });

  app.post("/api/projects", authenticate, (req, res) => {
    const { title, category, image, description, tags, github, link } = req.body;
    db.prepare(`
      INSERT INTO projects (title, category, image, description, tags, github, link)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(title, category, image, description, JSON.stringify(tags), github, link);
    res.json({ success: true });
  });

  app.put("/api/projects/:id", authenticate, (req, res) => {
    const { title, category, image, description, tags, github, link } = req.body;
    db.prepare(`
      UPDATE projects SET title = ?, category = ?, image = ?, description = ?, tags = ?, github = ?, link = ?
      WHERE id = ?
    `).run(title, category, image, description, JSON.stringify(tags), github, link, req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/projects/:id", authenticate, (req, res) => {
    db.prepare("DELETE FROM projects WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.post("/api/upload", authenticate, upload.single("file"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    res.json({ url: `/uploads/${req.file.filename}` });
  });

  // Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
