import express, { Router } from "express";
import validator, { check } from "express-validator";

import {
  getAllPlaces,
  getPlaceByPlaceId,
  getUserPlacesByUserId,
  createPlace,
  updatePlace,
  deletePlace,
} from "../controllers/places.controller.js";
import { fileUpload } from "../middleware/file-upload.middleware.js";
import { verifyJwt } from "../middleware/check-auth.middleware.js";

const router = Router();

router.get("/", getAllPlaces);
// Note: Dynamic routes should always be placed last i.e after static routes to avoid undefined conflicts
router.get("/:pid", getPlaceByPlaceId);
router.get("/user/:uid", getUserPlacesByUserId);

router.use(verifyJwt);

router.post(
  "/",
  fileUpload.single("image"), // req.file
  [
    // req.body
    check("title").not().isEmpty(),
    check("description").isLength({ min: 5 }),
    check("address").not().isEmpty(),
  ],
  createPlace
);

router.patch(
  "/:pid",
  [check("title").not().isEmpty(), check("description").isLength({ min: 5 })],
  updatePlace
);

router.delete("/:pid", deletePlace);

export default router;
