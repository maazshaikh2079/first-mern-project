import React, { useState, useCallback, useEffect } from "react";

let logoutTimer; // For auto-logout

export const useAuth = () => {
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState(); // false
  const [userId, setUserId] = useState(); // false

  const [tokenExpirationDate, setTokenExpirationDate] = useState(); // For auto-logout

  const loginHandler = useCallback((uid, token, expirationDate) => {
    // setIsLoggedIn(true);
    setToken(token);
    setUserId(uid);

    console.log("log> App.jsx - loginHandler() -");
    console.log(`log> token: ${token}`);
    console.log(`log> uid: ${uid}`);
    expirationDate &&
      console.log(
        `log> expirationDate.toISOString(): ${expirationDate.toISOString()}`
      );

    const tokenExpirationDate =
      expirationDate || new Date(new Date().getTime() + 1000 * 60 * 60);
    // expirationDate || new Date(new Date().getTime() + 10000);

    setTokenExpirationDate(tokenExpirationDate); // For auto-logout

    localStorage.setItem(
      "userData",
      JSON.stringify({
        userId: uid,
        token,
        expiration: tokenExpirationDate.toISOString(),
      })
    );
  }, []);

  const logoutHandler = useCallback(() => {
    // setIsLoggedIn(false);
    setToken(null);
    setUserId(null);

    setTokenExpirationDate(null); // For auto-logout

    localStorage.removeItem("userData");
  }, []);

  // For auto-login ->
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("userData"));

    if (
      storedData &&
      storedData.token &&
      new Date(storedData.expiration) > new Date()
    ) {
      console.log("log> App.jsx - useEffect() -");
      console.log(`log> token: ${storedData.token}`);
      console.log(`log> userId: ${storedData.userId}`);
      console.log(`log> expiration: ${storedData.expiration}`);

      loginHandler(
        storedData.userId,
        storedData.token,
        new Date(storedData.expiration)
      );

      console.log("log> App.jsx - useEffect() -");
      console.log("log> User auto-logged-in!");
    } else {
      console.log("log> App.jsx - useEffect() -");

      if (!storedData || !storedData.token) {
        console.log(
          "log> `!storedData` or `!storedData.token` i.e. localStorage is empty, log-in!"
        );
      } else {
        console.log(
          "log> token-expiration-date-time < current-date-time i.e. token expired, user auto-logged-out! log-in again."
        );
      }
    }
  }, []);

  // For auto-logout ->
  useEffect(() => {
    // when manaul-login or auto-login ->
    // if (token && tokenExpirationDate) {  // <- idts this is needed (unecessary confusion)
    if (token) {
      const remainingTime =
        tokenExpirationDate.getTime() - new Date().getTime();
      logoutTimer = setTimeout(logoutHandler, remainingTime);
    }
    // when manaul-logout
    // if token == null ->
    else {
      clearTimeout(logoutTimer);
    }
  }, [token]);

  return { token, userId, loginHandler, logoutHandler };
};
