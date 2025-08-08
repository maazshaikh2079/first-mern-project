import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import path from "path";
import express from "express";
import mongoose from "mongoose";

import { HttpError } from "./utils/HttpError.js";

const app = express();

// ✅ Enable JSON parsing
app.use(express.json());

// ✅ CORS middleware - must come BEFORE routes
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*"); // Allow all origins
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE");

  // ✅ For preflight requests (OPTIONS), return OK
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

// ✅ Serve static files
app.use("/uploads/images", express.static(path.join("uploads", "images")));

// Test route
app.get("/", (_, res) => res.send("<h1>Server started</h1>"));

// ✅ Import routes
import placeRouter from "./routes/places.routes.js";
import userRouter from "./routes/users.routes.js";

app.use("/api/places", placeRouter);
app.use("/api/users", userRouter);

// ❌ Route not found handler
app.use((req, res, next) => {
  const error = new HttpError("Could not find this route.", 404);
  next(error);
});

// ✅ General error handler
app.use((error, req, res, next) => {
  console.error("log> app.js - error:", error);

  if (req.file) {
    fs.unlink(req.file.path, (err) => {
      console.log("log> app.js - file delete error:", err);
    });
  }

  if (res.headersSent) {
    return next(error);
  }

  res.status(error.code || 500).json({
    message: error.message || "Something went wrong! - app.js",
  });
});

// ✅ Connect to MongoDB and start server
mongoose
  .connect(
    `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.spnz9mq.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority&appName=Cluster0`
  )
  .then(() =>
    app.listen(process.env.PORT || 5000, () => {
      console.log("log> Connected to database!");
      console.log(`log> app listening on PORT:${process.env.PORT || 5000}/`);
    })
  )
  .catch((error) => {
    console.log("log> MongoDB connection FAILED!!!");
    console.error(error);
  });
