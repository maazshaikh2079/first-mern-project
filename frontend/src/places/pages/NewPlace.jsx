import React, { useContext } from "react";
import { useHistory } from "react-router-dom";

import Input from "../../shared/components/FormElements/Input.jsx";
import Button from "../../shared/components/FormElements/Button.jsx";
import ErrorModal from "../../shared/components/UIElements/ErrorModal.jsx";
import LoadingSpinner from "../../shared/components/UIElements/LoadingSpinner.jsx";
import ImageUpload from "../../shared/components/FormElements/ImageUpload.jsx";
import {
  VALIDATOR_REQUIRE,
  VALIDATOR_MINLENGTH,
} from "../../shared/util/validators.js";
import { useForm } from "../../shared/hooks/form-hook.js";
import { useHttpClient } from "../../shared/hooks/http-hook.js";
import { AuthContext } from "../../shared/context/auth-context.js";
import "./PlaceForm.css";

/*
const formReducer = (state, action) => {
  switch (action.type) {
    case 'INPUT_CHANGE':
      let formIsValid = true;
      for (const inputId in state.inputs) {
        if (inputId === action.inputId) {
          formIsValid = formIsValid && action.isValid;
        }
        else {
          formIsValid = formIsValid && state.inputs[inputId].isValid;
        }
      }
      return {
        ...state,
        inputs: {
          ...state.inputs,
          [action.inputId]: { value: action.value, isValid: action.isValid }
        },
        isValid: formIsValid
      };
    default:
      return state;
  }
};
*/

const NewPlace = () => {
  const auth = useContext(AuthContext);
  const { isLoading, error, sendRequest, clearError } = useHttpClient();

  const [formState, inputHandler] = useForm(
    // inputs:
    {
      // initialInputs
      title: {
        value: "",
        isValid: false,
      },
      description: {
        value: "",
        isValid: false,
      },
      address: {
        value: "",
        isValid: false,
      },
      image: {
        value: null,
        isValid: false,
      },
    },
    // isValid: (formValidity)
    false // initialFormValidity
  );

  /*
  const [formState, dispatch] = useReducer(formReducer, {
    inputs: {
      title: {
        value: '',
        isValid: false
      },
      description: {
        value: '',
        isValid: false
      },
      address: {
        value: '',
        isValid: false
      },
    },
    isValid: false
  });
  */

  /*
  const inputHandler = useCallback((id, value, isValid) => {
    dispatch({
      type: 'INPUT_CHANGE',
      value: value,
      isValid: isValid,
      inputId: id
    })
  }, []);
  // const titleInputHandler = useCallback((id, value, isValid) => {}, []);
  // const descriptionInputHandler = useCallback((id, value, isValid) => {}, []);
  // const addressInputHandler = useCallback((id, value, isValid) => {}, []);
  */

  const history = useHistory();

  const placeSubmitHandler = async (event) => {
    event.preventDefault();
    // console.log("log> formState.inputs:-"); console.log(formState.inputs); // send this to backend!
    // console.log("log> formState:-"); console.log(formState);

    // POST request -> createPlace() - places.controller.js
    try {
      const formData = new FormData();
      formData.append("title", formState.inputs.title.value);
      formData.append("description", formState.inputs.description.value);
      formData.append("address", formState.inputs.address.value);
      // formData.append("creator", auth.userId);
      formData.append("image", formState.inputs.image.value);
      const responseData = await sendRequest(
        // url:
        `${import.meta.env.VITE_BACKEND_URL}/api/places`,
        // method:
        "POST",
        /*
        // body:
        JSON.stringify({
          title: formState.inputs.title.value,
          description: formState.inputs.description.value,
          address: formState.inputs.address.value,
          creator: auth.userId,
        }),
        // header:
        { "Content-Type": "application/json" }
         */
        // body & headers(auto):
        formData,
        // header:
        {
          Authorization: "Bearer " + auth.token,
        }
      );
      console.log("log> responseData:-");
      console.log(responseData);
      // responseData = {creation: { place: createdPlace.toObject({ getters: true }), result }}
      history.push("/");
    } catch (err) {
      console.log(`log> Error: ${err.message}`);
    }
  };

  return (
    <>
      <ErrorModal error={error} onClear={clearError} />
      <form className="place-form" onSubmit={placeSubmitHandler}>
        {isLoading && <LoadingSpinner asOverlay />}
        <Input
          id="title"
          element="input"
          type="text"
          label="Title"
          validators={[VALIDATOR_REQUIRE()]} // [only] array of validators
          errorText="Please enter a valid title."
          onInput={inputHandler}
          // onInput={titleInputHandler}
        />
        <Input
          id="description"
          element="textarea"
          label="Description"
          validators={[VALIDATOR_MINLENGTH(5)]} // [only] array of validators
          errorText="Please enter a valid description (at least 5 characters)."
          onInput={inputHandler}
          // onInput={descriptionInputHandler}
        />
        <Input
          id="address"
          element="input"
          label="Address"
          validators={[VALIDATOR_REQUIRE()]}
          errorText="Please enter a valid address."
          onInput={inputHandler}
          // onInput={addressInputHandler}
        />
        <ImageUpload
          id="image"
          onInput={inputHandler}
          errorText="Please provide an image."
        />
        <Button type="submit" disabled={!formState.isValid}>
          ADD PLACE
        </Button>
      </form>
    </>
  );
};

export default NewPlace;
