import axios from "axios";

import { HttpError } from "./HttpError.js";

const API_KEY = process.env.GOOGLE_API_KEY;

async function getCoordinatesForAddress(address) {
  // return {  // dummy return value (Temporary dummy fallback if Google API fails) (read below comments)
  //     lat: 40.7484474,
  //     lng: -73.9871516,
  // };

  // axios.get(`https://maps.googleapis.com/maps/api/geocode/json?address=1600+Amphitetheat&key=YOUR_API_KEY`);

  const response = await axios.get(
    `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${API_KEY}`
  );

  const data = response.data;

  // if error occurs:-
  // data = {
  //   error_message: 'The provided API key is invalid. ',
  //   results: [],
  //   status: 'REQUEST_DENIED'
  // }

  // Temporary dummy fallback if Google API fails  (remove this when)
  if (data.error_message) {
    console.log(`log> Error: ${data.error_message} - location.js`);
    console.log("log> Returning dummy coordinates");
    return {
      // dummy return coordinate values
      lat: 40.7484474,
      lng: -73.9871516,
    };
  }

  if (
    !data ||
    data.status === "ZERO_RESULTS" ||
    !data.results ||
    !data.results.length // data.results.length === 0
  ) {
    const error = new HttpError(
      data.error_message
        ? `Could not find location. Error: ${data.error_message}` // true
        : `Could not find location for the specified address OR `, // false
      // `Could not find location for the specified address`,
      422
    );
    throw error;
  }

  const coordinates = data.results[0].geometry.location;

  return coordinates;
}

export { getCoordinatesForAddress };
