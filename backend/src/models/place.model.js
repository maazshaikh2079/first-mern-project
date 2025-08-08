import mongoose, { Schema, model } from "mongoose";

const placeSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      // index: true,
    },
    image: {
      type: String, // cloudinary url
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    // creator: {
    //   type: String,
    //   required: true,
    //   trim: true,
    // },
    creator: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Place = model("Place", placeSchema);
// Note: above code line will create `places` collection in `places` database
