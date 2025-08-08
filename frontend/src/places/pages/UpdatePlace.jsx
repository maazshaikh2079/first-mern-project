import React, { useEffect, useState, useContext } from "react";
import { useParams, useHistory } from "react-router-dom";

import Input from "../../shared/components/FormElements/Input.jsx";
import Button from "../../shared/components/FormElements/Button.jsx";
import Card from "../../shared/components/UIElements/Card.jsx";
import LoadingSpinner from "../../shared/components/UIElements/LoadingSpinner.jsx";
import ErrorModal from "../../shared/components/UIElements/ErrorModal.jsx";
import {
  VALIDATOR_REQUIRE,
  VALIDATOR_MINLENGTH,
} from "../../shared/util/validators.js";
import { useForm } from "../../shared/hooks/form-hook.js";
import { useHttpClient } from "../../shared/hooks/http-hook.js";
import { AuthContext } from "../../shared/context/auth-context.js";
import "./PlaceForm.css";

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

const UpdatePlace = () => {
  const auth = useContext(AuthContext);

  const { isLoading, error, sendRequest, clearError } = useHttpClient();

  const [loadedPlace, setLoadedPlace] = useState();
  const placeId = useParams().placeId;
  const history = useHistory();

  const [formState, inputHandler, setFormData] = useForm(
    {
      // initialInputs in concern with updating place details (i.e. Edit)
      title: {
        value: "", // value: indentifiedPlace.title
        isValid: false, // isValid: true
      },
      description: {
        value: "", // value: indentifiedPlace.description,
        isValid: false, // isValid: true
      },
    },
    false // initialFormValidity in concern with updating place details (i.e. Edit)
  );

  // const indentifiedPlace = DUMMY_PLACES.find((place) => place.id === placeId);

  useEffect(() => {
    // request -> getPlaceByPlaceId() - places.controller.js
    const fetchPlace = async () => {
      try {
        const responseData = await sendRequest(
          // url:
          `${import.meta.env.VITE_BACKEND_URL}/api/places/${placeId}`
        );
        // storing place from response in `loadedPlace` variable(state) ->
        setLoadedPlace(responseData.place);
        // setting place data in `formState` ->
        setFormData(
          // inputs:
          {
            title: {
              value: responseData.place.title, // OR  value: loadedPlace.title, // Note: this might give null value due to state batch
              isValid: true,
            },
            description: {
              value: responseData.place.description, // OR  value: loadedPlace.description, // Note: this might give null value due to state batch
              isValid: true,
            },
          },
          // isValid: (formValidity)
          true
        );
      } catch (err) {
        console.log(`log> Error: ${err.message}`);
      }
    };
    fetchPlace();
  }, []);
  // }, [placeId]);
  // }, [sendRequest, placeId, setFormData]);

  // if (!formState.inputs.title.value) {  // OR {!formState.inputs.title.value && !formState.inputs.discription.value}
  if (isLoading) {
    // Remember-> #2: Here: component <UpdatePlace /> will renders before useEffect
    return (
      <div className="center">
        {/* <h2>Loading...</h2> */}
        <LoadingSpinner />
        {console.log("log> Form data Loading...")}
        {console.log("log> formState:-")}
        {console.log(formState)}
        {console.log("log> setFormData:-")}
        {console.log(setFormData)}
      </div>
    );
  }

  if (!loadedPlace && !error) {
    return (
      <div className="center">
        <Card className="center">
          <h2>Could not find place!</h2>
        </Card>
      </div>
    );
  }

  const placeUpdateSubmitHandler = async (event) => {
    event.preventDefault();

    // console.log("log> formState.inputs:-"); console.log(formState.inputs); // send this to backend!
    // logs // console.log("log> formState:-"); console.log(formState);

    // PATCH request -> updatePlace() - places.controller.js
    try {
      const responseData = await sendRequest(
        // url:
        `${import.meta.env.VITE_BACKEND_URL}/api/places/${placeId}`,
        // method:
        "PATCH",
        // body:
        JSON.stringify({
          title: formState.inputs.title.value,
          description: formState.inputs.description.value,
        }),
        // headers:
        {
          "Content-Type": "application/json",
          Authorization: "Bearer " + auth.token,
        }
      );
      console.log("log> responseData:-");
      console.log(responseData);
      // console.log("log> auth.userId:", auth.userId, typeof auth.userId);
      history.push(`/${auth.userId}/places`);
      // OR  history.push("/" + auth.userId + "/places");
    } catch (err) {
      console.log(`log> Error: ${err.message}`);
    }
  };

  return (
    // Remember-> #2: Here: component <UpdatePlace /> will renders after useEffect
    // Note: The bellow logs will be printed twice indicating re-render 2 times (i.e. rendering of component UpdatePlace for the 2nd and 3rd time).
    // 2nd time rendering is the re-rendering after useEffect.
    // TODO: Find out the reseoan for 3rd time rendering of the component
    // Hint: react-router-dom tags like <Route>, <Link>. etc... can be the reason. Refer ReactJsChat
    <>
      {console.log("log> Form data Loaded!")}
      {console.log("log> formState:-")}
      {console.log(formState)}
      {console.log("log> setFormData:-")}
      {console.log(setFormData)}
      <ErrorModal error={error} onClear={clearError} />
      {!isLoading && loadedPlace && (
        <form className="place-form" onSubmit={placeUpdateSubmitHandler}>
          <Input
            id="title"
            element="input"
            type="text"
            label="Title"
            validators={[VALIDATOR_REQUIRE()]}
            errorText="Please enter a valid title."
            onInput={inputHandler}
            // value={formState.inputs.title.value}
            // initialValue={formState.inputs.title.value}
            initialValue={loadedPlace.title}
            // isValid={formState.inputs.title.isValid}
            // initialIsValid={formState.inputs.title.isValid}
            initialIsValid={true}
          />
          <Input
            id="description"
            element="textarea"
            label="Description"
            validators={[VALIDATOR_MINLENGTH(5)]}
            errorText="Please enter a valid description (min. 5 characters)."
            onInput={inputHandler}
            initialValue={loadedPlace.description}
            // initialValue={formState.inputs.description.value}
            // value={formState.inputs.description.value}
            initialIsValid={true}
            // initialIsValid={formState.inputs.description.isValid}
            // isValid={formState.inputs.description.isValid}
          />
          <Button type="submit" disabled={!formState.isValid}>
            UPDATE PLACE
          </Button>
        </form>
      )}
    </>
  );
};

export default UpdatePlace;
