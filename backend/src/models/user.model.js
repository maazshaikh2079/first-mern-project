import mongoose, { Schema, model } from "mongoose";
// npm install --save mongoose-unique-validator --legacy-peer-deps
// import uniqueValidator from "mongoose-unique-validator";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      // unique: true,
      // lowercase: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 8,
      trim: true,
    },
    pfp: {
      type: String, // cloudinary url
      required: true,
      trim: true,
    },
    // image: {
    //   type: String, // cloudinary url
    //   required: true,
    //   trim: true,
    // },
    // places: {
    //   type: Number, // String
    //   required: true,
    // },
    places: [
      {
        type: Schema.Types.ObjectId,
        ref: "Place",
        required: true,
      },
    ],
    // refreshToken: {
    //   type: String,
    // },
  },
  {
    timestamps: true,
  }
);

// userSchema.plugin(uniqueValidator);

export const User = model("User", userSchema);
