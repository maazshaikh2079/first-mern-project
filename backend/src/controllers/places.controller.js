import fs from "fs";

import { v4 as uuidv4 } from "uuid";
import validator, { validationResult } from "express-validator";
import mongoose from "mongoose";

import { HttpError } from "../utils/HttpError.js";
import { getCoordinatesForAddress } from "../utils/location.js";
import { Place } from "../models/place.model.js";
import { User } from "../models/user.model.js";
import {
  uploadOnCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.js";

let DUMMY_PLACES = [
  {
    id: "p1",
    title: "Empire State Building",
    description: "One of the most famous sky scrapers in the world!",
    imageUrl:
      "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nr2DgmOqqiXL0Nkvt_ddoWGCV7gkNRXFxer2rc6ClVRmqbMsbCi_SpRT4a2Wvqh6-AESNklxOiYI4O6ABbeyQA-8_3ztIHZrTipOQ=w408-h272-k-no",
    address: "20 W 34th St, New York, NY 10001",
    location: {
      lat: 40.7484405,
      lng: -73.9878584,
    },
    creator: "u1",
  },
  {
    id: "p2",
    title: "Statue of Liberty",
    description: "A symbol of freedom and democracy, gifted by France in 1886.",
    imageUrl:
      "https://lh3.googleusercontent.com/gps-cs-s/AC9h4no6X3xc9DiExhbRb0PxqRzo_HyhRXx6NNZDa5jX1P7F1MYPAygNPEuH_m1hCf68oZ2SYt-00X0LJJuEVONyBS-94a1-hRInUzcF_exkWNyQeInryw8eIKau1Z871CT5cyA3s_4m=s1360-w1360-h1020-rw",
    address: "Liberty Island, New York, NY 10004",
    location: {
      lat: 40.689247,
      lng: -74.044502,
    },
    creator: "u2",
  },
  {
    id: "p3",
    title: "Great Wall of China",
    description: "A historic fortification stretching over 13,000 miles.",
    imageUrl:
      "https://images.unsplash.com/photo-1608037521277-154cd1b89191?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JlYXQlMjB3YWxsJTIwb2YlMjBjaGluYXxlbnwwfHwwfHx8MA%3D%3D",
    address: "Huairou District, Beijing, China",
    location: {
      lat: 40.431908,
      lng: 116.570374,
    },
    creator: "u3",
  },
  {
    id: "p4",
    title: "Taj Mahal",
    description:
      "A white marble mausoleum and a masterpiece of Mughal architecture.",
    imageUrl:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8VGFqJTIwTWFoYWx8ZW58MHx8MHx8fDA%3D",
    address: "Dharmapuri, Forest Colony, Agra, Uttar Pradesh 282001, India",
    location: {
      lat: 27.175144,
      lng: 78.042142,
    },
    creator: "u1",
  },
  {
    id: "p5",
    title: "Sydney Opera House",
    description:
      "A world-renowned performing arts venue with a unique sail-like design.",
    imageUrl:
      "https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U3lkbmV5JTIwT3BlcmElMjBIb3VzZXxlbnwwfHwwfHx8MA%3D%3D",
    address: "Bennelong Point, Sydney NSW 2000, Australia",
    location: {
      lat: -33.856784,
      lng: 151.215297,
    },
    creator: "u2",
  },
  {
    id: "p6",
    title: "Colosseum",
    description:
      "An ancient amphitheater that hosted gladiatorial contests in Roman times.",
    imageUrl:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29sb3NzZXVtfGVufDB8fDB8fHww",
    address: "Piazza del Colosseo, 1, 00184 Roma RM, Italy",
    location: {
      lat: 41.89021,
      lng: 12.492231,
    },
    creator: "u3",
  },
  {
    id: "p7",
    title: "Machu Picchu",
    description:
      "A 15th-century Inca citadel located high in the Andes Mountains.",
    imageUrl:
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWFjaHUlMjBQaWNjaHV8ZW58MHx8MHx8fDA%3D",
    address: "08680, Peru",
    location: {
      lat: -13.163141,
      lng: -72.544963,
    },
    creator: "u3",
  },
  {
    id: "p8",
    title: "Christ the Redeemer",
    description: "A towering statue of Jesus Christ overlooking the city.",
    imageUrl:
      "https://images.unsplash.com/photo-1655642272518-05aaf7b8726e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2hyaXN0JTIwdGhlJTIwUmVkZWVtZXJ8ZW58MHx8MHx8fDA%3D",
    address: "Parque Nacional da Tijuca, Rio de Janeiro, Brazil",
    location: {
      lat: -22.951916,
      lng: -43.210487,
    },
    creator: "u3",
  },
  {
    id: "p9",
    title: "Big Ben",
    description: "The iconic clock tower of the Palace of Westminster.",
    imageUrl:
      "https://images.unsplash.com/photo-1674738689581-cdba855a5790?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8QmlnJTIwQmVufGVufDB8fDB8fHww",
    address: "Westminster, London SW1A 0AA, United Kingdom",
    location: {
      lat: 51.500729,
      lng: -0.124625,
    },
    creator: "u1",
  },
  {
    id: "p11",
    title: "My-World spawn-point",
    description: "Default spawn-point (seed) of Steve's minecraft world",
    imageUrl:
      "https://preview.redd.it/tz5x7auxxd791.jpg?width=640&crop=smart&auto=webp&s=93a1c4c7c93dbc0a6271c696ce6cafe00df73d48",
    address: "Minecraft seed",
    location: {
      lat: 979235,
      lng: -979235,
    },
    creator: "u4",
  },
];

const DUMMY_USERS = [
  {
    id: "u1",
    name: "Maaz Shaikh",
    image: "https://i.ibb.co/p6mmQg1M/Formal-infront-dias.jpg",
    places: 3,
  },
  {
    id: "u2",
    name: "Max Schwaz",
    image:
      "https://images.pexels.com/photos/839011/pexels-photo-839011.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    places: 2,
  },
  {
    id: "u3",
    name: "Patrick",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY20tT_B44jyp2dDnHUEqWjYcWen11HDassA&s",
    places: 5,
  },
  {
    id: "u4",
    name: "Steve",
    // image: "https://wallpapers.com/images/featured/minecraft-steve-ddmaz5uwtulpk3cv.jpg",
    // image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOnuDi4MRpsTfylrmYo11JUxuf0lSivzKfTxWn6TA3LkLlEuozyQKyuZxkukW9v2PjGik&usqp=CAU",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvkbhbqRdDTakSl_fo8-RT5Vuqh0gzjXAXTc_riwP4gNTycEz56nUVc80Rnm1uDv_ihgE&usqp=CAU",
    // image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDqViwsrLYdQqUpbLc3hdLz_W5LOt34E6dGIlSw3Kesq0vtjz8BPaoNeuSrIvM1kkh9Qg&usqp=CAU",
    places: 1,
  },
];

const getAllPlaces = async (req, res, next) => {
  console.log("log> GET req in `/places`");

  let allPlaces;
  try {
    allPlaces = await Place.find().exec();
    console.log("log> allPlaces :-");
    console.log(allPlaces);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not get places. Error: ${err}`,
      422
    );
    console.log(
      `log> Something went wrong! could not get places.\nlog> Error: ${err}`
    );
    return next(error);
  }

  if (!allPlaces) {
    const error = new HttpError("Could not get places", 404);
    console.log("log> Error: Could not get places");
    return next(error);
  }

  // res
  //   // .send('<h1>GET req in Places</h1>')
  //   .json(allPlaces);

  res.json({
    places: allPlaces.map((place) => place.toObject({ getters: true })),
  });
};

const getPlaceByPlaceId = async (req, res, next) => {
  console.log("log> GET req in `/places`");

  const placeId = req.params.pid; // req = { ..., params: {..., pid: 'p1'}}
  // const place = DUMMY_PLACES.find((place) => place.id === placeId);

  let place;
  try {
    place = await Place.findById(placeId);
    console.log("log> place:-");
    console.log(place);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not find place. Error: ${err}`,
      422
    );
    console.log(
      `log> Something went wrong! could not find place.\nlog> Error: ${err}`
    );
    return next(error);
  }

  if (!place) {
    // return res
    //   .status(404)
    //   .json({message: 'Could not find a place for the provided place id.'})

    // const error = new Error(
    //   "Could not find a place for the provided place id."
    // );
    // error.code = 404;
    // throw error;
    // // return next(error);

    // throw new HttpError(
    //   "Could not find a place for the provided place id.",
    //   404
    // );

    const error = new HttpError(
      "Could not find a place for the provided place id.",
      404
    );
    return next(error);
  }

  res
    // .json(
    //   place  // OR  place: place
    // )
    // .json([  // if no place found by `:pid`, `json()` will return empty `[]`
    //   place
    // ])
    .json({
      // if no place found by `:pid`, `json()` will return empty `{}`
      place: place.toObject({ getters: true }), // `toObject` converts `place` into normal js object and `{getters: true}` gives `id`(string) based on `_id`(objectid)
    });
};

const getUserPlacesByUserId = async (req, res, next) => {
  console.log("log> GET req in `/places`");

  const userId = req.params.uid; // req = { ..., params: {..., uid: 'u1'}}
  // const userPlaces = DUMMY_PLACES.filter((place) => place.creator === userId); // Get all places where creator matches userId and store them in `userPlaces` array

  // Note: uncomment 'OR' code below to understand `populate()` (use Postman)

  let userPlaces;
  // OR
  // let user;
  try {
    userPlaces = await Place.find({ creator: userId });
    console.log("log> userPlaces:-");
    console.log(userPlaces);
    // OR
    // user = await User.findById(userId).populate("places");
    // console.log("log> user:-"); console.log(user);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not get user's places. Error: ${err}`,
      // `Something went wrong! could not get user. Error: ${err}`,
      422
    );
    console.log(
      `log> Something went wrong! could not get user's places.\nlog> Error: ${err}`
      // `log> Something went wrong! could not get user.\nlog> Error: ${err}`
    );
    return next(error);
  }

  // if (!userPlaces || !userPlaces.length) {  // Note: This will even thrown an error when there is a registered user with no places created of its own
  if (!userPlaces) {
    // OR
    // if (!user || !user.places.length) {
    // return res
    //   .status(404)
    //   .json({message: 'Could not find user's places for the provided user id.'})

    // const error = new Error("Could not find user's places for the provided user id.");
    // error.code = 404;
    // // throw error;
    // return next(error);

    // return next(
    //   new HttpError("Could not find user's places for the provided user id.", 404)
    // );

    const error = new HttpError(
      "Could not find user's places for the provided user id.",
      // "Could not find user or user's places for the provided user id.",
      404
    );
    return next(error);
  }

  res.json({
    userPlaces: userPlaces.map((place) => place.toObject({ getters: true })),
  });
  // OR
  // res.json({
  //   places: user.places.map((place) => place.toObject({ getters: true })),
  //   user,
  // });
};

{
  // {
  //   "title": "New York Stock Exchange",
  //   "description":
  //     "the heart of Wall Street where the money lives.",
  //    "imageUrl": "https://images.unsplash.com/photo-1631216166880-9e9b51577962?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   "address": "11 Wall St, New York, NY 10005",
  //   "creator": "u1"
  // }
  // {
  //   "title": "Pyramids of Giza",
  //   "description":
  //     "Ancient pyramids, including the Great Pyramid, built as tombs for pharaohs.",
  //    "imageUrl": "https://images.unsplash.com/photo-1708992485876-f193e746f6dd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8UHlyYW1pZHMlMjBvZiUyMEdpemF8ZW58MHx8MHx8fDA%3D",
  //   "address": "Al Haram, Giza Governorate, Egypt",
  //   "creator": "u2"
  // }
  // {
  //   "title": "Great Wall of China",
  //   "description":
  //     "A historic fortification stretching over 13,000 miles.",
  //    "imageUrl": "https://images.unsplash.com/photo-1608037521277-154cd1b89191?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JlYXQlMjB3YWxsJTIwb2YlMjBjaGluYXxlbnwwfHwwfHx8MA%3D%3D",
  //   "address": "Huairou District, Beijing, China",
  //   "creator": "u3"
  // }
  // {
  //   "title": "My-World spawn-point",
  //   "description":
  //     "Default spawn-point (seed) of Steve's minecraft world.",
  //    "imageUrl": "https://preview.redd.it/tz5x7auxxd791.jpg?width=640&crop=smart&auto=webp&s=93a1c4c7c93dbc0a6271c696ce6cafe00df73d48",
  //   "address": "Minecraft seed",
  //   "creator": "u4"
  // }
  // {
  //   "title": "Taj Mahal",
  //   "description":
  //     "A white marble mausoleum and a masterpiece of Mughal architecture.",
  //    "imageUrl": "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8VGFqJTIwTWFoYWx8ZW58MHx8MHx8fDA%3D",
  //   "address": "Dharmapuri, Forest Colony, Agra, Uttar Pradesh 282001, India",
  //   "creator": "u1"
  // }
  // {
  //   "title": "Big Ben",
  //   "description":
  //     "The iconic clock tower of the Palace of Westminster.",
  //    "imageUrl": "https://images.unsplash.com/photo-1674738689581-cdba855a5790?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8QmlnJTIwQmVufGVufDB8fDB8fHww",
  //   "address": "Westminster, London SW1A 0AA, United Kingdom",
  //   "creator": "u2"
  // }
}

const createPlace = async (req, res, next) => {
  console.log("log> POST req in `/places`");

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    // OR  if (errors.not().isEmpty())
    console.log("log> Errors:-");
    console.log(errors);
    return next(
      new HttpError("Inavlid inputs passed, please ckeck your data.", 422)
    );
  }

  // const { title, description, address, creator } = req.body;
  // req.body = {..., title:"", description: "", address: "", creator: "" }
  // const title = req.body.title;

  const { title, description, address } = req.body;

  // getting corrdinates from address before saving it in db ->
  let coordinates;
  try {
    coordinates = await getCoordinatesForAddress(address);
  } catch (error) {
    return next(error);
  }

  // uploading image on cloudinary to get image url before saving it in db ->
  const imageLocalPath = req.file.path;

  if (!imageLocalPath) {
    // throw new ApiError(400, "log> Avatar file is missing!");
    console.log(
      "log> Error: Image file is missing locally! - places.controller.js - createPlace()"
    );
    throw new Error(
      "Image file is missing locally! - places.controller.js - createPlace()",
      400
    );
  }

  let image;
  try {
    image = await uploadOnCloudinary(imageLocalPath);
    console.log("log> image:-");
    console.log(image);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not upload image to cloudinary\nError: ${err} - places.controller.js - createPlace()`,
      400
    );
    console.log(`log> Error: ${error.message}`);
    return next(error);
  }

  if (!image || !image.url) {
    const error = new HttpError(
      "`image` or `image.url` is not present on cloudinary - places.controller.js - createPlace()",
      400
    );
    console.log(`log> Error: ${error.message}`);

    return next(error);
  }

  if (image?.url && image.url.startsWith("http://")) {
    image.url = image.url.replace(/^http:\/\//i, "https://");
  }

  const newPlace = new Place({
    title,
    description,
    // image: image.url
    //   ? image.url
    //   : "https://i.ibb.co/nqyC2z7B/default-image-placeholder.webp",
    image:
      image?.url || "https://i.ibb.co/nqyC2z7B/default-image-placeholder.webp",
    address,
    location: coordinates, // cooridinates = { lat: Num, lng: -Num }
    // creator,
    creator: req.userData.userId,
  });

  // DUMMY_PLACES.push(newPlace);
  // DUMMY_PLACES.unshift(newPlace);

  let user;
  try {
    // user = await User.findById(creator);
    user = await User.findById(req.userData.userId);
    // console.log("log> user:-"); console.log(user);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong while 'User.findById(creator)' Error: ${err} - places.controller.js - createPlace()`,
      500
    );
    console.log(
      `log> Something went wrong while 'User.findById(creator)'\nlog>Error: ${err} - places.controller.js - createPlace()`
    );
    return next(error);
  }

  if (!user) {
    const error = new HttpError(
      `User with id: ${creator} does not exist in \`users\` collection of db - places.controller.js - createPlace()`,
      401
    );
    console.log(`log> Error: ${error.message}`);

    return next(error);
  }

  let result;
  try {
    // result = await newPlace.save(); console.log("log> Place created!");
    const session = await mongoose.startSession();
    session.startTransaction();
    result = await newPlace.save({ session });
    // console.log("log> result:-"); console.log(result);
    user.places.push(newPlace);
    result = await user.save({ session });
    // console.log("log> result:-"); console.log(result);
    result = await session.commitTransaction();
    // console.log("log> result:-"); console.log(result);
  } catch (err) {
    const error = new HttpError(`Could not create a place! Error: ${err}`, 500);
    console.log(`log> Could not create a place!\nlog> Error: ${err}`);
    return next(error);
  }

  // res.status(201).json(newPlace);
  // res.status(201).json({ place: newPlace });
  // res.status(201).json(result);
  res.status(201).json({
    creation: { place: newPlace.toObject({ getters: true }), result },
  });
};

const updatePlace = async (req, res, next) => {
  console.log("log> PATCH req in `/places`");

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    // OR  if (errors.not().isEmpty())
    console.log("log> Errors:-");
    console.log(errors);
    throw new HttpError("Inavlid inputs passed, please ckeck your data.", 422);
  }

  const { title, description } = req.body;
  const placeId = req.params.pid;

  // place = { ...DUMMY_PLACES.find((place) => place.id === placeId) }; // Note: This assigns a seprate copy of found object in `DUMMY_PLACES` array instead of holding it's reference
  // const placeIndex = DUMMY_PLACES.findIndex((place) => place.id === placeId);

  let place;
  try {
    place = await Place.findById(placeId);
    console.log("log> place:-");
    console.log(place);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not find place for updation. Error: ${err}`,
      422
    );
    console.log(
      `log> Something went wrong! could not find place for updation.\nlog> Error: ${err}`
    );
    return next(error);
  }

  if (!place) {
    // return res
    //   .status(404)
    //   .json({message: 'Could not find a place with the provided place id for updation process.'})

    // const error = new Error(
    //   "Could not find a place with the provided place id for updation process."
    // );
    // error.code = 404;
    // throw error;
    // // return next(error);

    // throw new HttpError(
    //   "Could not find a place with the provided place id for updation process.",
    //   404
    // );

    const error = new HttpError(
      "Could not find a place with the provided place id for updation process.",
      404
    );
    return next(error);
  }

  if (place.creator.toString() !== req.userData.userId) {
    const error = new HttpError(
      "Forbidden! You are not allowed to edit/update this place as you are not the creator of this place - places.controller.js - updatePlace()",
      403
      // 403 Forbidden -> Used when authentication is valid but the user does not have permission to perform the action.
      // Meaning: "You are logged in, but you don't have rights to do this."
    );
    console.log(`log> Error: ${error.message}`);

    return next(error);
  }

  // DUMMY_PLACES[placeIndex] = place;  // overwritting the existing place object in `DUMMY_PLACES` array with new updated place object

  place.title = title;
  place.description = description;

  console.log("log> updated `place`:-");
  console.log(place);

  let result;
  try {
    result = await place.save();
    console.log("log> result:-");
    console.log(result);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not save updated place. Error: ${err}`,
      422
    );
    console.log(
      `log> Something went wrong! could not save updated place.\nlog> Error: ${err}`
    );
    return next(error);
  }

  res
    .status(201)
    .json({ updation: { place: place.toObject({ getters: true }), result } });
};

const deletePlace = async (req, res, next) => {
  console.log("log> DELETE req in `/places`");

  const placeId = req.params.pid;

  // if (!DUMMY_PLACES.find((place) => place.id === placeId)) {
  //   throw new HttpError("Cloud not find a place with provided id for deletion process.", 404);
  // }

  let place;
  try {
    place = await Place.findById(placeId).populate("creator");
    console.log("log> place:-");
    console.log(place);
    console.log("log> place.creator (i.e. user):-");
    console.log(place.creator);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not find place for deletion. Error: ${err}`,
      500
    );
    console.log(
      `log> Something went wrong! could not find place for deletion.\nlog> Error: ${err}`
    );
    return next(error);
  }

  if (!place) {
    // return res
    //   .status(404)
    //   .json({message: 'Could not find a place with the provided place id for deletion process.'})

    // const error = new Error(
    //   "Could not find a place with the provided place id for deletion process."
    // );
    // error.code = 404;
    // throw error;
    // // return next(error);

    // throw new HttpError(
    //   "Could not find a place with the provided place id for deletion process.",
    //   404
    // );

    const error = new HttpError(
      "Could not find a place with the provided place id for deletion process.",
      404
    );
    return next(error);
  }

  // Note: we are using populate method above therefore `place.creator.toString()` wont work, as `place.creator` will hold whole [`user`] object, thats why using below condition ->
  if (place.creator.id !== req.userData.userId) {
    const error = new HttpError(
      "Forbidden! You are not allowed to delete this place as you are not the creator of this place - places.controller.js - deletePlace()",
      403
      // 403 Forbidden -> Used when authentication is valid but the user does not have permission to perform the action.
      // Meaning: "You are logged in, but you don't have rights to do this."
    );
    console.log(`log> Error: ${error.message}`);
    return next(error);
  }

  // DUMMY_PLACES = DUMMY_PLACES.filter((place) => place.id !== placeId);

  // // For deleting image file stored in `uploads/images`
  // const imagePath = place.image;

  // Here ->
  // For deleteing place image from cloudinary after deleting place from db
  let imageUrl = place.image;

  // Deleting place from db
  let result;
  try {
    // result = await place.remove();  // depricated
    // result = await place.deleteOne(); // console.log("log> result:-"); console.log(result);
    const session = await mongoose.startSession();
    session.startTransaction();
    result = await place.deleteOne({ session });
    // console.log("log> result:-"); console.log(result);
    place.creator.places.pull(place); // i.e. user.places.pull(place)
    result = await place.creator.save({ session }); // i.e. user.save({ session })
    // console.log("log> result:-"); console.log(result);
    result = await session.commitTransaction();
    // console.log("log> result:-"); console.log(result);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong! could not remove place. Error: ${err}`,
      500
    );
    console.log(
      `log> Something went wrong! could not remove place.\nlog> Error: ${err}`
    );
    return next(error);
  }

  // // For deleting image file stored in `uploads/images`
  // fs.unlink(imagePath, (err) => {
  //   console.log("log> places.controller.js - err:-");
  //   console.log(err);
  // });

  // deleting place image from cloudinary after place got deleted from db
  try {
    const result = await deleteFromCloudinary(imageUrl);
    console.log(
      "log> place.controller.js - deletePlace() - deleteFromCloudinary() - result:-"
    );
    console.log(result);
  } catch (err) {
    const error = new HttpError(
      `Something went wrong while deleteFromCloudinary()\nError: ${err} - places.controller.js - deletePlace()`,
      400
    );
    console.log(`log> Error: ${error.message}`);
    return next(error); // <- Comment this, Not critical error
  }

  res.status(200).json({
    // deletion: { message: `Deleted place with id:${placeId}`, result },
    deletion: { message: `Deleted place with id:${placeId}` },
  });
};

export {
  getAllPlaces,
  getPlaceByPlaceId,
  getUserPlacesByUserId,
  createPlace,
  updatePlace,
  deletePlace,
};
