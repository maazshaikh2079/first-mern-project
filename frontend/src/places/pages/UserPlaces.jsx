import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import PlaceList from "../components/PlaceList.jsx";
import ErrorModal from "../../shared/components/UIElements/ErrorModal.jsx";
import LoadingSpinner from "../../shared/components/UIElements/LoadingSpinner.jsx";
import { useHttpClient } from "../../shared/hooks/http-hook.js";

// const DUMMY_PLACES = [
//   {
//     id: "p1",
//     title: "Empire State Building",
//     description: "One of the most famous sky scrapers in the world!",
//     imageUrl:
//       "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nr2DgmOqqiXL0Nkvt_ddoWGCV7gkNRXFxer2rc6ClVRmqbMsbCi_SpRT4a2Wvqh6-AESNklxOiYI4O6ABbeyQA-8_3ztIHZrTipOQ=w408-h272-k-no",
//     address: "20 W 34th St, New York, NY 10001",
//     location: {
//       lat: 40.7484405,
//       lng: -73.9878584,
//     },
//     creator: "u1",
//   },
//   {
//     id: "p2",
//     title: "Statue of Liberty",
//     description: "A symbol of freedom and democracy, gifted by France in 1886.",
//     imageUrl:
//       "https://lh3.googleusercontent.com/gps-cs-s/AC9h4no6X3xc9DiExhbRb0PxqRzo_HyhRXx6NNZDa5jX1P7F1MYPAygNPEuH_m1hCf68oZ2SYt-00X0LJJuEVONyBS-94a1-hRInUzcF_exkWNyQeInryw8eIKau1Z871CT5cyA3s_4m=s1360-w1360-h1020-rw",
//     address: "Liberty Island, New York, NY 10004",
//     location: {
//       lat: 40.689247,
//       lng: -74.044502,
//     },
//     creator: "u2",
//   },
//   {
//     id: "p3",
//     title: "Great Wall of China",
//     description: "A historic fortification stretching over 13,000 miles.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1608037521277-154cd1b89191?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JlYXQlMjB3YWxsJTIwb2YlMjBjaGluYXxlbnwwfHwwfHx8MA%3D%3D",
//     address: "Huairou District, Beijing, China",
//     location: {
//       lat: 40.431908,
//       lng: 116.570374,
//     },
//     creator: "u3",
//   },
//   {
//     id: "p4",
//     title: "Taj Mahal",
//     description:
//       "A white marble mausoleum and a masterpiece of Mughal architecture.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8VGFqJTIwTWFoYWx8ZW58MHx8MHx8fDA%3D",
//     address: "Dharmapuri, Forest Colony, Agra, Uttar Pradesh 282001, India",
//     location: {
//       lat: 27.175144,
//       lng: 78.042142,
//     },
//     creator: "u1",
//   },
//   {
//     id: "p5",
//     title: "Sydney Opera House",
//     description:
//       "A world-renowned performing arts venue with a unique sail-like design.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U3lkbmV5JTIwT3BlcmElMjBIb3VzZXxlbnwwfHwwfHx8MA%3D%3D",
//     address: "Bennelong Point, Sydney NSW 2000, Australia",
//     location: {
//       lat: -33.856784,
//       lng: 151.215297,
//     },
//     creator: "u2",
//   },
//   {
//     id: "p6",
//     title: "Colosseum",
//     description:
//       "An ancient amphitheater that hosted gladiatorial contests in Roman times.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29sb3NzZXVtfGVufDB8fDB8fHww",
//     address: "Piazza del Colosseo, 1, 00184 Roma RM, Italy",
//     location: {
//       lat: 41.89021,
//       lng: 12.492231,
//     },
//     creator: "u3",
//   },
//   {
//     id: "p7",
//     title: "Machu Picchu",
//     description:
//       "A 15th-century Inca citadel located high in the Andes Mountains.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWFjaHUlMjBQaWNjaHV8ZW58MHx8MHx8fDA%3D",
//     address: "08680, Peru",
//     location: {
//       lat: -13.163141,
//       lng: -72.544963,
//     },
//     creator: "u3",
//   },
//   {
//     id: "p8",
//     title: "Christ the Redeemer",
//     description: "A towering statue of Jesus Christ overlooking the city.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1655642272518-05aaf7b8726e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2hyaXN0JTIwdGhlJTIwUmVkZWVtZXJ8ZW58MHx8MHx8fDA%3D",
//     address: "Parque Nacional da Tijuca, Rio de Janeiro, Brazil",
//     location: {
//       lat: -22.951916,
//       lng: -43.210487,
//     },
//     creator: "u3",
//   },
//   {
//     id: "p9",
//     title: "Big Ben",
//     description: "The iconic clock tower of the Palace of Westminster.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1674738689581-cdba855a5790?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8QmlnJTIwQmVufGVufDB8fDB8fHww",
//     address: "Westminster, London SW1A 0AA, United Kingdom",
//     location: {
//       lat: 51.500729,
//       lng: -0.124625,
//     },
//     creator: "u1",
//   },
//   {
//     id: "p10",
//     title: "Pyramids of Giza",
//     description:
//       "Ancient pyramids, including the Great Pyramid, built as tombs for pharaohs.",
//     imageUrl:
//       "https://images.unsplash.com/photo-1708992485876-f193e746f6dd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8UHlyYW1pZHMlMjBvZiUyMEdpemF8ZW58MHx8MHx8fDA%3D",
//     address: "Al Haram, Giza Governorate, Egypt",
//     location: {
//       lat: 29.979235,
//       lng: 31.134202,
//     },
//     creator: "u3",
//   },
//   {
//     id: "p11",
//     title: "My-World spawn-point",
//     description: "Default spawn-point (seed) of Steve's minecraft world",
//     imageUrl:
//       "https://preview.redd.it/tz5x7auxxd791.jpg?width=640&crop=smart&auto=webp&s=93a1c4c7c93dbc0a6271c696ce6cafe00df73d48",
//     address: "Minecraft seed",
//     location: {
//       lat: 979235,
//       lng: -979235,
//     },
//     creator: "u4",
//   },
// ];

const UserPlaces = () => {
  const { isLoading, error, sendRequest, clearError } = useHttpClient();

  const [loadedPlaces, setLoadedPlaces] = useState([]);
  const userId = useParams().userId;

  // const loadedPlaces = DUMMY_PLACES.filter(place => place.creator === userId)

  useEffect(() => {
    // request -> getUserPlacesByUserId() - places.controller.js
    const fecthPlaces = async () => {
      try {
        const responseData = await sendRequest(
          // url:
          `${import.meta.env.VITE_BACKEND_URL}/api/places/user/${userId}`
        );

        console.log("log> responseData:-");
        console.log(responseData);

        setLoadedPlaces(responseData.userPlaces);
      } catch (err) {
        console.log(`log> Error: ${err.message}`);
      }
    };
    fecthPlaces();
  }, [sendRequest, userId]);
  // }, [sendRequest, userId]);

  const deletedPlaceHandler = (deletedPlaceId) => {
    setLoadedPlaces((prevPlaces) =>
      prevPlaces.filter((place) => place.id !== deletedPlaceId)
    );
  };

  return (
    <>
      <ErrorModal error={error} onClear={clearError} />
      {/* {isLoading && (
        <div className="center">
          <LoadingSpinner />
        </div>
      )}
      {!isLoading && loadedPlaces && <PlaceList items={loadedPlaces} />} */}
      {/* OR */}
      {isLoading ? (
        <div className="center">
          <LoadingSpinner />
        </div>
      ) : (
        <PlaceList items={loadedPlaces} onDeletePlace={deletedPlaceHandler} />
      )}
    </>
  );
};

export default UserPlaces;
