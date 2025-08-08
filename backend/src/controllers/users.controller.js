import { v4 as uuidv4 } from "uuid";
import validator, { validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { HttpError } from "../utils/HttpError.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

const DUMMY_USERS = [
  {
    id: "u1",
    name: "Maaz Shaikh",
    email: "maaz@gmail.com",
    password: "maaz1234",
    image: "https://i.ibb.co/p6mmQg1M/Formal-infront-dias.jpg",
    places: 3,
  },
  {
    id: "u2",
    name: "Max Schwaz",
    email: "max@gmail.com",
    password: "max1234",
    image:
      "https://images.pexels.com/photos/839011/pexels-photo-839011.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    places: 2,
  },
  {
    id: "u3",
    name: "Patrick",
    email: "patrick@gmail.com",
    password: "patrick1234",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY20tT_B44jyp2dDnHUEqWjYcWen11HDassA&s",
    places: 5,
  },
  {
    id: "u4",
    name: "Steve",
    email: "steve@gmail.com",
    password: "steve1234",
    // image: "https://wallpapers.com/images/featured/minecraft-steve-ddmaz5uwtulpk3cv.jpg",
    // image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOnuDi4MRpsTfylrmYo11JUxuf0lSivzKfTxWn6TA3LkLlEuozyQKyuZxkukW9v2PjGik&usqp=CAU",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvkbhbqRdDTakSl_fo8-RT5Vuqh0gzjXAXTc_riwP4gNTycEz56nUVc80Rnm1uDv_ihgE&usqp=CAU",
    // image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDqViwsrLYdQqUpbLc3hdLz_W5LOt34E6dGIlSw3Kesq0vtjz8BPaoNeuSrIvM1kkh9Qg&usqp=CAU",
    places: 1,
  },
];

const getAllUsers = async (req, res, next) => {
  console.log("log> GET req in `/users`");

  // if (!DUMMY_USERS.length) {
  //   return next(new HttpError("Could not get all users", 404));
  // }

  let allUsers;
  try {
    // allUsers = await User.find().exec(); // `exec()` returns actuall promise
    allUsers = await User.find({}, "-password");
    console.log("log> allUsers :-");
    console.log(allUsers);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not get allUsers. Error: ${err}`,
      422
    );
    console.log(
      `log> Something went wrong! could not get allUsers.\nlog> Error: ${err}`
    );
    return next(error);
  }

  if (!allUsers) {
    const error = new HttpError("Could not get users", 404);
    console.log("log> Error: Could not get users");
    return next(error);
  }

  // res.json(DUMMY_USERS);

  // res
  //   // .send('<h1>GET req in Users</h1>')
  //   .json(allUsers);

  res.json({
    users: allUsers.map((user) => user.toObject({ getters: true })),
  });
};

// TODO: Update this controller function even though this function is never requested in FE
const getUserByUserId = (req, res, next) => {
  console.log("log> GET req in `/users`");

  const userId = req.params.uid; // req = { ..., params: {..., uid: 'u1'}}
  const user = DUMMY_USERS.find((user) => user.id == userId);

  if (!user) {
    return next(
      new HttpError("Could not find user for the provided user id.", 404)
    );
  }

  res.json(user);
};

{
  // {
  //     "name": "Maaz Shaikh",
  //     "image": "https://i.ibb.co/p6mmQg1M/Formal-infront-dias.jpg",
  //     "email": "maaz@gmail.com",
  //     "password": "maaz1234",
  //     "places": 3
  // }
  // {
  //     "name": "Max Schwaz",
  //     "image": "https://images.pexels.com/photos/839011/pexels-photo-839011.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
  //     "email": "max@gmail.com",
  //     "password": "max1234",
  //     "places": 2
  // }
  // {
  //   "name": "Patrick",
  //     "image":
  //     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY20tT_B44jyp2dDnHUEqWjYcWen11HDassA&s",
  //   "email": "patrick@gmail.com",
  //   "password": "patrick1234",
  //   "places": 5
  // }
  // {
  //     "name": "Steve",
  //     "email": "steve@gmail.com",
  //     "password": "steve1234",
  //     "image":
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvkbhbqRdDTakSl_fo8-RT5Vuqh0gzjXAXTc_riwP4gNTycEz56nUVc80Rnm1uDv_ihgE&usqp=CAU",
  //     "places": 1
  // }
}

const signupUser = async (req, res, next) => {
  console.log("log> POST req in `/users`");

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    console.log("log> Errors:-");
    console.log(errors);
    // throw new HttpError("Inavlid inputs passed, please ckeck your data.", 422);  // sync
    return next(
      // async
      new HttpError("Inavlid inputs passed, please ckeck your data.", 422)
    );
  }

  // const { name, image, email, password } = req.body;
  const { name, email, password } = req.body;

  console.log("log> req.file"); // uploaded image
  console.log(req.file);
  console.log("log> req.body"); // email, name, password
  console.log(req.body); // email, name, password

  // const registeredUser = DUMMY_USERS.find((user) => user.email === email);

  let registeredUser;
  try {
    registeredUser = await User.findOne({ email });
    console.log("log> registeredUser:-");
    console.log(registeredUser);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not check whether the user is already registered or not.\nError: ${err}`,
      500
    );
    console.log(
      `log> Something went wrong! could not check whether the user is already registered or not.\nError: ${err}`
    );
    // console.log(`log> ${error.message}`);
    return next(error);
  }

  if (registeredUser) {
    // return next(  // async
    //   new HttpError("User already registered.", 401)
    // );
    // throw new HttpError("User already registered.", 401); // sync

    console.log(
      "log> Error: User already registered. - users.controller.js - signupUser()"
    );
    const error = new HttpError("User already registered.", 422);
    return next(error);
  }

  let hashedPassword;
  try {
    hashedPassword = await bcrypt.hash(password, 12);
  } catch (err) {
    const error = new HttpError(
      `Cloud not hash user's password.\nError: ${err}`,
      500
    );
    console.log(`log> ${error.message} - users.controller.js - signupUser()`);
    return next(error);
  }

  // uploading image on cloudinary to get image url before saving it in db ->
  const pfpLocalPath = req.file.path;

  if (!pfpLocalPath) {
    // throw new ApiError(400, "log> Avatar file is missing!");
    console.log(
      "log> Error: Pfp file is missing locally! - user.controller.js - signupUser()"
    );
    throw new Error(
      "Pfp file is missing locally! - user.controller.js - signupUser()",
      400
    );
  }

  let pfp;
  try {
    pfp = await uploadOnCloudinary(pfpLocalPath);
    console.log("log> pfp:-");
    console.log(pfp);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not upload pfp to cloudinary\nError: ${err} - user.controller.js - signupUser()`,
      400
    );
    console.log(`log> Error: ${error.message}`);
    return next(error);
  }

  if (!pfp || !pfp.url) {
    const error = new HttpError(
      "`pfp` or `pfp.url` is not present on cloudinary - user.controller.js - signupUser()",
      400
    );
    console.log(`log> Error: ${error.message}`);

    return next(error);
  }

  if (pfp?.url && pfp.url.startsWith("http://")) {
    pfp.url = pfp.url.replace(/^http:\/\//i, "https://");
  }

  const newUser = new User({
    name,
    // pfp: image || (!image && "https://i.ibb.co/VpwB5Hx3/default-avatar.webp"),
    // pfp: "https://i.ibb.co/VpwB5Hx3/default-avatar.webp",
    // pfp: "http://localhost:5000/" + req.file.path,
    // pfp: pfp.url ? pfp.url : "https://i.ibb.co/VpwB5Hx3/default-avatar.webp",
    pfp: pfp?.url || "https://i.ibb.co/VpwB5Hx3/default-avatar.webp",
    email,
    password: hashedPassword,
    places: [],
  });

  console.log("log> newUser:-");
  console.log(newUser);

  // DUMMY_USERS.push(newUser);

  let result;
  try {
    result = await newUser.save();
    console.log("log> result:-");
    console.log(result);
  } catch (err) {
    const error = new HttpError(`Could not register user!\nError: ${err}`, 500);
    console.log(`log> Could not register user!\nlog> Error: ${err}`);
    // console.log(`log> ${error.message}`);
    return next(error);
  }

  let token;
  try {
    token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      process.env.MY_JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );

    console.log("log> token:-");
    console.log(token);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong while generating token\nError: ${err} - users.controller.js - signupUser()`,
      422
    );
    // console.log(`log> ${error.message}`);
    return next(error);
  }

  res.status(201).json({
    registeration: {
      message: "User registered",
      // user: newUser.toObject({ getters: true }),
      userId: newUser.id,
      email: newUser.email,
      token,
      // result,
    },
  });
};

const loginUser = async (req, res, next) => {
  console.log("log> POST req in `/users`");

  const { email, password } = req.body;

  // const identifiedUser = DUMMY_USERS.find((user) => user.email === email);

  let identifiedUser;
  try {
    identifiedUser = await User.findOne({ email });
    console.log("log> identifiedUser:-");
    console.log(identifiedUser);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not check whether the user exist or not in db. Error: ${err}`,
      500
    );
    console.log(
      `log> Something went wrong! could not check whether the user exist or not in db.\nlog> Error: ${err}`
    );
    return next(error);
  }

  // if (!identifiedUser || identifiedUser.password !== password) {
  if (!identifiedUser) {
    // return next(  // async
    //   new HttpError("User is not registered or credentials might be wrong.", 401)
    // );
    // throw new HttpError( // sync
    //   "User is not registered or credentials might be wrong.",
    //   401
    // );

    const error = new HttpError(
      // "User is not registered or credentials might be wrong.",
      "User is not registered, sign-up first.",
      401
    );
    console.log("log> Error: User is not registered, sign-up first.");

    return next(error);
  }

  let isValidPassword = false;
  try {
    isValidPassword = await bcrypt.compare(password, identifiedUser.password);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong while password commarison.\nError: ${err} - users.controller.js - loginUser()`,
      500
    );

    return next(error);
  }

  if (!isValidPassword) {
    const error = new HttpError(`Invalid password, could not log-in`, 401);
    console.log(`log> Error: Invalid password, could not log-in`);

    return next(error);
  }

  let token;
  try {
    token = jwt.sign(
      { userId: identifiedUser.id, email: identifiedUser.email },
      process.env.MY_JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );
  } catch (err) {
    const error = new HttpError(
      `Something went wrong while generating token\nError: ${err} - users.controller.js - loginUser()`,
      422
    );
    // console.log(`log> ${error.message}`);
    return next(error);
  }

  res.json({
    login: {
      message: "User logged-in",
      // user: identifiedUser.toObject({ getters: true }),
      userId: identifiedUser.id,
      email: identifiedUser.email,
      token,
    },
  });
};

export { getAllUsers, getUserByUserId, signupUser, loginUser };
