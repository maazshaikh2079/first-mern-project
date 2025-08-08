import React from "react";
import { Link } from "react-router-dom";

import Avatar from "../../shared/components/UIElements/Avatar.jsx";
import Card from "../../shared/components/UIElements/Card.jsx";
import "./UserItem.css";

const UserItem = (props) => {
  return (
    <li className="user-item">
      <Card className="user-item__content">
        <Link to={`/${props.id}/places`}>
          <div className="user-item__image">
            {/* <Avatar image={props.pfp} alt={props.name} /> */}
            <Avatar
              // image={`${import.meta.env.VITE_BACKEND_URL}/${props.pfp}`} // <- for local image file url
              image={props.pfp} // <- for cloudinary image file url
              alt={props.name}
            />
          </div>
          <div className="user-item__info">
            <h2>{props.name}</h2>
            <h3>
              {props.placeCount} {props.placeCount === 1 ? "Place" : "Places"}
            </h3>
          </div>
        </Link>
      </Card>
    </li>
  );
};

export default UserItem;
