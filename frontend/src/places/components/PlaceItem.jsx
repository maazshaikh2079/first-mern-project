import React, { useState, useContext } from "react";

import Card from "../../shared/components/UIElements/Card.jsx";
import Button from "../../shared/components/FormElements/Button.jsx";
import Modal from "../../shared/components/UIElements/Modal.jsx";
import Map from "../../shared/components/UIElements/Map.jsx";
import ErrorModal from "../../shared/components/UIElements/ErrorModal.jsx";
import LoadingSpinner from "../../shared/components/UIElements/LoadingSpinner.jsx";
import { AuthContext } from "../../shared/context/auth-context.js";
import { useHttpClient } from "../../shared/hooks/http-hook.js";
import "./PlaceItem.css";

const PlaceItem = (props) => {
  const { isLoading, error, sendRequest, clearError } = useHttpClient();

  const auth = useContext(AuthContext);

  const [showMap, setShowMap] = useState(false); // <- i

  const [showConfirmationModal, setShowConfirmationModal] = useState(false); // <- ii

  const openMapHandler = () => setShowMap(true); // <- i
  const closeMapHandler = () => setShowMap(false); // <- i

  const showDeleteWarningHandler = () => setShowConfirmationModal(true); // <- ii
  const cancelDeleteHandler = () => setShowConfirmationModal(false); // <- ii
  const confirmDeleteHandler = async () => {
    // <- ii
    setShowConfirmationModal(false);

    console.log("log> DELETING...");

    // DELETE request -> deletePlace() - places.controller.js
    try {
      // Deleting place from db ->
      const responseData = await sendRequest(
        // url:
        `${import.meta.env.VITE_BACKEND_URL}/api/places/${props.id}`,
        // method:
        "DELETE",
        // body:
        null,
        // headers:
        {
          Authorization: "Bearer " + auth.token,
        }
      );
      console.log("log> responseData:-");
      console.log(responseData);

      // Deleting place from `loadedPlaces`array(state) ->
      props.onDelete(props.id);
    } catch (err) {
      console.log(`log> Error: ${err.message}`);
    }
  };

  return (
    <>
      <ErrorModal error={error} onClear={clearError} />
      {/* Note: Default Hidden:- */}
      {/* `VIEW ON MAP` Modal:- */}
      <Modal
        show={showMap} // This prop is for CSSTransition tag's `in` attribute
        onCancel={closeMapHandler} // This prop is for Backdrop's `onClick` attribute
        header={props.address}
        contentClass="place-item__modal-content"
        footerClass="place-item__modal-actions"
        footer={<Button onClick={closeMapHandler}>CLOSE</Button>}
      >
        <div className="map-container">
          <Map center={props.coordinates} zoom={16} />
        </div>
      </Modal>

      {/* Note: Default Hidden:- */}
      {/* Deletion Confirmation Modal:- */}
      <Modal
        show={showConfirmationModal} // This prop is for CSSTransition tag's `in` attribute
        onCancel={cancelDeleteHandler} // This prop is for Backdrop's `onClick` attribute
        header="Are you sure?"
        // contentClass="place-item__modal-content"   // avoid using this here
        footerClass="place-item__modal-actions"
        footer={
          <>
            <Button inverse onClick={cancelDeleteHandler}>
              CANCEL
            </Button>
            <Button danger onClick={confirmDeleteHandler}>
              DELETE
            </Button>
          </>
        }
      >
        <p>
          Do want to proceed and delete this place? Please note that it can't be
          undone thereafter.
        </p>
      </Modal>

      {/* Note: Default Displayed:- */}
      <li className="place-item">
        <Card className="place-item__content">
          {isLoading && <LoadingSpinner asOverlay />}
          <div className="place-item__image">
            {/* <img src={props.image} alt={props.title} /> */}
            <img
              // src={`${import.meta.env.VITE_BACKEND_URL}/${props.image}`} // <- for local image file url
              src={props.image} // <- for cloudinary image file url
              alt={props.title}
            />
          </div>
          <div className="place-item__info">
            <h2>{props.title}</h2>
            <h3>{props.address}</h3>
            <p>{props.description}</p>
          </div>
          <div className="place-item__actions">
            <Button inverse onClick={openMapHandler}>
              VIEW ON MAP
            </Button>
            {auth.userId === props.creatorId && (
              <>
                <Button to={`/places/${props.id}`}>EDIT</Button>
                <Button danger onClick={showDeleteWarningHandler}>
                  DELETE
                </Button>
              </>
            )}
          </div>
        </Card>
      </li>
    </>
  );
};

export default PlaceItem;
