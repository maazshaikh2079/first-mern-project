import React, { useContext } from "react";
import { useParams } from "react-router-dom";

import PlaceItem from "./PlaceItem.jsx";
import Card from "../../shared/components/UIElements/Card.jsx";
import Button from "../../shared/components/FormElements/Button.jsx";
import { AuthContext } from "../../shared/context/auth-context.js";
import "./PlaceList.css";

const PlaceList = (props) => {
  const auth = useContext(AuthContext);
  const userId = useParams().userId;

  if (props.items.length === 0) {
    return (
      <div className="place-list center">
        <Card>
          <h2>No places found</h2>
          {!auth.userId || auth.userId !== userId ? null : (
            <>
              <h2>Maybe create one?</h2>
              <Button to="/places/new">Share Place</Button>
            </>
          )}
        </Card>
      </div>
    );
  }

  return (
    <ul className="place-list">
      {props.items.map((place) => (
        <PlaceItem
          key={place.id}
          id={place.id}
          image={place.image}
          title={place.title}
          description={place.description}
          address={place.address}
          creatorId={place.creator}
          coordinates={place.location}
          onDelete={props.onDeletePlace}
        />
      ))}
    </ul>
  );
};

export default PlaceList;
