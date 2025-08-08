import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import path from "path";

import express from "express";
// import bodyParser from "body-parser"; // no need of this
import mongoose from "mongoose";

import { HttpError } from "./utils/HttpError.js";

const app = express();

// app.use(bodyParser.urlencoded());
// app.use(bodyParser.json());
app.use(express.json());

// CORS middleware
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*"); // Allow all origins
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE");

  // For preflight requests (OPTIONS), return OK
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

// Serve static files
// app.use("/uploads/images", express.static(path.join("uploads", "images")));

// Test route
app.get("/", (_, res) => res.send("<h1>Server started</h1>"));

// routes import
import placeRouter from "./routes/places.routes.js";
import userRouter from "./routes/users.routes.js";

// routes declaration in middleware `use`
app.use("/api/places", placeRouter);
app.use("/api/users", userRouter);

// Eror handling:-

// Error handler for Unsupported Routes (Route not found handler)
app.use((req, res, next) => {
  const error = new HttpError("Could not find this route.", 404);
  // throw error;
  return next(error);
});

// General error handler
app.use((error, req, res, next) => {
  console.log("log> app.js - error:-");
  console.error(error); // log for debugging

  // Note: Below `if` block will delete image file from `uploads/images` folder, if there is an error while user registration (signupUser()) and request carries image file (i.e req.file) and image file is present in `uploads/images` folder
  if (req.file) {
    fs.unlink(req.file.path, (err) => {
      console.log("log> app.js - file delete err:-");
      console.log(err);
    });
  }

  if (res.headersSent) {
    return next(error);
  }

  // Ensure error.code is numeric; fallback to 500
  const status = typeof error.code === "number" ? error.code : 500;

  res.status(status).json({
    message:
      error.message ||
      "Something went wrong! An unknown error occurred - app.js",
  });
});

// Server listening:- // TODO: listen in `index.js`
// app.listen(5000, () =>
//   console.log("log> app listening on `http://localhost:5000/`")
// );

mongoose
  .connect(
    // `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.spnz9mq.mongodb.net/places?retryWrites=true&w=majority&appName=Cluster0`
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
    console.log("log> Error:-");
    console.error(error);
  });
