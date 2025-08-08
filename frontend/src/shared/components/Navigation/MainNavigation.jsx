// TODO: bellow

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import MainHeader from './MainHeader';
import NavLinks from './NavLinks.jsx';
import SideDrawer from './SideDrawer.jsx';
import Backdrop from '../UIElements/Backdrop.jsx';
import './MainNavigation.css';

// TODO: use useEffect to hide/show the `SideDrawer` as the screen changes is dynamically by user
// (refer data-fintech-landing-page app)

const MainNavigation = props => {
  const [drawerIsOpen, setDrawerIsOpen] = useState(false);

  const openDrawerHandler = () => {
    setDrawerIsOpen(true);
  };

  const closeDrawerHandler = () => {
    setDrawerIsOpen(false);
  };


  return (
    <>
      {drawerIsOpen && (
        <Backdrop onClick={closeDrawerHandler}/>
      )}
      {/* OR */}
      {/* {drawerIsOpen ? (
        <Backdrop onClick={closeDrawerHandler} />
      ) : null} */}
      <SideDrawer show={drawerIsOpen}>  {/* <- TODO */}
        <nav className='main-navigation__drawer-nav'>
          <NavLinks  onClick={closeDrawerHandler}/>
        </nav>
      </SideDrawer>
      <MainHeader>
        <button className="main-navigation__menu-btn" onClick={openDrawerHandler}>
          <span />
          <span />
          <span />
        </button>
        <h1 className="main-navigation__title">
          <Link to="/">YourPlaces</Link>
        </h1>
        <nav className='main-navigation__header-nav'>
          <NavLinks />
        </nav>
      </MainHeader>
    </>
  );
};

export default MainNavigation;
