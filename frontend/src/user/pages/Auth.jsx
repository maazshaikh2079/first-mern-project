import React, { useState, useEffect, useContext } from "react";

import Card from "../../shared/components/UIElements/Card.jsx";
import Input from "../../shared/components/FormElements/Input.jsx";
import Button from "../../shared/components/FormElements/Button.jsx";
import ErrorModal from "../../shared/components/UIElements/ErrorModal.jsx";
import LoadingSpinner from "../../shared/components/UIElements/LoadingSpinner.jsx";
import ImageUpload from "../../shared/components/FormElements/ImageUpload.jsx";
import {
  VALIDATOR_EMAIL,
  VALIDATOR_MINLENGTH,
  VALIDATOR_REQUIRE,
} from "../../shared/util/validators.js";
import { useForm } from "../../shared/hooks/form-hook.js";
import { AuthContext } from "../../shared/context/auth-context.js";
import { useHttpClient } from "../../shared/hooks/http-hook.js";
import "./Auth.css";

const Auth = () => {
  const auth = useContext(AuthContext);

  const [isLoginMode, setIsLoginMode] = useState(true);
  const { isLoading, error, sendRequest, clearError } = useHttpClient();

  const [formState, inputHandler, setFormData] = useForm(
    // inputs:
    {
      email: {
        value: "",
        isValid: false,
      },
      password: {
        value: "",
        isValid: false,
      },
    },
    // isValid:  (i.e. form's validity)
    false
  );

  const switchModeHandler = () => {
    // If Login mode ->
    if (!isLoginMode) {
      setFormData(
        {
          // inputs
          // ...formState.inputs, // avoid this here; this will bring `name` field (i.e. object) again in `formState.inputs`
          // Overwriting formSate.inputs:-
          email: {
            value: formState.inputs.email.value,
            isValid: formState.inputs.email.isValid,
          },
          password: {
            value: formState.inputs.password.value,
            isValid: formState.inputs.password.isValid,
          },
        },
        // Note: if u wise to use this code; uncoment the if state in form-hook.js's switch case 'INPUT_CHANGE' ->
        // { // inputs
        //   ...formState.inputs,
        //   name: undefined,
        //   image: undefined,
        // },
        formState.inputs.email.isValid && formState.inputs.password.isValid // isValid  (i.e. form's validity)
      );
    }
    // If Sign-up mode ->
    else {
      setFormData(
        {
          // inputs
          // Updating formState.inputs by adding `name` init:-
          ...formState.inputs,
          name: {
            value: "",
            isValid: false,
          },
          image: {
            value: null,
            isValid: false,
          },
        },
        false // isValid  (i.e. form's validity)
      );
    }
    setIsLoginMode((prevMode) => !prevMode);
  };

  const authSubmitHandler = async (event) => {
    event.preventDefault();
    console.log(isLoginMode ? "log> Log-in mode" : "log> Sign-up mode");
    console.log("log> formState:-");
    console.log(formState);
    // !isLoginMode && console.log("log> Name:", formState.inputs.name.value);
    // console.log("log> Email:", formState.inputs.email.value);
    // console.log("log> Password:", formState.inputs.password.value);

    // if login mode ->
    if (isLoginMode) {
      // request -> loginUser() - users.controller.js
      try {
        const responseData = await sendRequest(
          // await sendRequest(
          // url:
          `${import.meta.env.VITE_BACKEND_URL}/api/users/login`,
          // method:
          "POST",
          // body:
          JSON.stringify({
            email: formState.inputs.email.value,
            password: formState.inputs.password.value,
          }),
          // header:
          { "Content-Type": "application/json" }
        );
        console.log("log> responseData:-");
        console.log(responseData);
        // console.log("log> User logged-in");
        console.log(`log> ${responseData.login.message}!`);
        // auth.loginHandler(responseData.login.user.id);
        auth.loginHandler(responseData.login.userId, responseData.login.token);
      } catch (err) {
        console.log(`log> Error: ${err.message}`);
      }
    }
    // if signup mode -> // OR if (!isLoginMode) {
    else {
      // request -> signupUser() - users.controller.js
      try {
        const formData = new FormData();
        formData.append("email", formState.inputs.email.value); // email (type string)
        formData.append("name", formState.inputs.name.value); // name (type string)
        formData.append("password", formState.inputs.password.value); // password (type string)
        formData.append("image", formState.inputs.image.value); // image (type File object)
        // console.log("formState:-"); console.log(formState);
        // console.log("formData:-"); console.log(formData);
        const responseData = await sendRequest(
          // await sendRequest(
          // url:
          `${import.meta.env.VITE_BACKEND_URL}/api/users/signup`,
          // method:
          "POST",
          // // body:
          // JSON.stringify({
          //   name: formState.inputs.name.value,
          //   email: formState.inputs.email.value,
          //   password: formState.inputs.password.value,
          // }),
          // // headers:
          // { "Content-Type": "application/json" }
          // body & headers(auto):
          formData
        );
        console.log("log> responseData:-");
        console.log(responseData);
        // console.log("log> User signed-up (registered)");
        console.log(`log> ${responseData.registeration.message}!`);
        // auth.loginHandler(responseData.registeration.user.id);
        auth.loginHandler(
          responseData.registeration.userId,
          responseData.registeration.token
        );
      } catch (err) {
        console.log(`log> Error: ${err.message}`);
      }
    }
  };

  // Debugging: Temporarily bind it to window (not recommended for production)
  useEffect(() => {
    window.formState = formState;
  }, [formState]);

  return (
    <>
      <ErrorModal error={error} onClear={clearError} />
      <Card className="authentication">
        {isLoading && <LoadingSpinner asOverlay />}
        <h2>Login Required</h2>
        <hr />
        <form onSubmit={authSubmitHandler}>
          {!isLoginMode && (
            <>
              <Input
                element="input"
                id="name"
                type="text"
                label="Your Name"
                validators={[VALIDATOR_REQUIRE()]}
                errorText="Please enter a name!"
                onInput={inputHandler}
              />
              <ImageUpload
                center
                id="image"
                onInput={inputHandler}
                errorText="Please provide an image."
              />
            </>
          )}
          <Input
            element="input"
            id="email"
            type="email"
            label="E-Mail"
            validators={[VALIDATOR_EMAIL()]}
            errorText="Please enter a valid email address!"
            onInput={inputHandler}
          />
          <Input
            element="input"
            id="password"
            type="password"
            label="Password"
            validators={[VALIDATOR_MINLENGTH(8)]}
            errorText="Please enter a valid password! at least 8 characters."
            onInput={inputHandler}
          />
          <Button type="submit" disabled={!formState.isValid}>
            {isLoginMode ? "LOGIN" : "SIGNUP"}
          </Button>
        </form>
        <Button inverse onClick={switchModeHandler}>
          SWITCH TO {isLoginMode ? "SIGNUP" : "LOGIN"}
        </Button>
      </Card>
    </>
  );
};

export default Auth;
