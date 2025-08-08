// npm i --save react-router-dom@5 --save-exact
// import React, { useState, useCallback, useEffect } from "react";
import React, { Suspense, useState, useCallback, useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Redirect,
  Switch,
} from "react-router-dom";

import Users from "./user/pages/Users.jsx";
// import NewPlace from "./places/pages/NewPlace.jsx";
// import UserPlaces from "./places/pages/UserPlaces.jsx";
// import UpdatePlace from "./places/pages/UpdatePlace.jsx";
// import Auth from "./user/pages/Auth.jsx";

import MainNavigation from "./shared/components/Navigation/MainNavigation.jsx";
import LoadingSpinner from "./shared/components/UIElements/LoadingSpinner.jsx";

import { AuthContext } from "./shared/context/auth-context.js";
import { useAuth } from "./shared/hooks/auth-hook.js";

// const Users = React.lazy(() => import("./user/pages/Users.jsx"));
const NewPlace = React.lazy(() => import("./places/pages/NewPlace.jsx"));
const UserPlaces = React.lazy(() => import("./places/pages/UserPlaces.jsx"));
const UpdatePlace = React.lazy(() => import("./places/pages/UpdatePlace.jsx"));
const Auth = React.lazy(() => import("./user/pages/Auth.jsx"));

const App = () => {
  const { userId, token, loginHandler, logoutHandler } = useAuth();

  let routes;

  // if (isLoggedIn) {
  if (token) {
    routes = (
      <Switch>
        <Route path="/" exact>
          <Users />
        </Route>
        <Route path="/:userId/places" exact>
          <UserPlaces />
        </Route>
        <Route path="/places/new" exact>
          <NewPlace />
        </Route>
        <Route path="/places/:placeId" exact>
          <UpdatePlace />
        </Route>
        <Redirect to="/" />
      </Switch>
    );
  }
  // // if not loggedIn ->
  // if !token ->
  else {
    routes = (
      <Switch>
        <Route path="/" exact>
          <Users />
        </Route>
        <Route path="/:userId/places" exact>
          <UserPlaces />
        </Route>
        <Route path="/auth" exact>
          <Auth />
        </Route>
        <Redirect to="/auth" />
      </Switch>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        // isLoggedIn,
        isLoggedIn: !!token,
        token: token,
        userId,
        loginHandler,
        logoutHandler,
      }}
    >
      <Router>
        <MainNavigation />
        <main>
          {/*
          <Switch>
            <Route path="/" exact>
              <Users />
            </Route>
            <Route path="/:userId/places" exact>
              <UserPlaces />
            </Route>
            <Route path="/places/new" exact>
              <NewPlace />
            </Route>
            <Route path="/places/:placeId" exact>
              <UpdatePlace />
            </Route>
            <Route path="/auth" exact>
              <Auth />
            </Route>
            <Redirect to="/" />
          </Switch>
          */}
          <Suspense
            fallback={
              <div className="center">
                <LoadingSpinner />
              </div>
            }
          >
            {routes}
          </Suspense>
        </main>
      </Router>
    </AuthContext.Provider>
  );
};

export default App;
