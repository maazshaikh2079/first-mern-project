import React, { useRef, useState, useEffect } from "react";

import Button from "./Button.jsx";
import "./ImageUpload.css";

const ImageUpload = (props) => {
  const [file, setFile] = useState();
  const [isValid, setIsValid] = useState(false);
  const [previewUrl, setPreviewUrl] = useState();
  //   const [previewUrl, setPreviewUrl] = useState(
  //      "https://i.ibb.co/VpwB5Hx3/default-avatar.webp"
  //   );

  const filePickerRef = useRef();

  useEffect(() => {
    if (!file) return;
    const fileReader = new FileReader();
    fileReader.onload = () => {
      setPreviewUrl(fileReader.result);
    };
    fileReader.readAsDataURL(file);
  }, [file]);

  const pickedHandler = (event) => {
    // console.log("log> pickedHandler: event.target:-"); console.log(event.target);
    // console.log("log> event.target.value: ", event.target.value);
    // console.log("log> event.target.files:- "); console.log(event.target.files);
    // console.log("log> event.target.files[0].name: ", event.target.files[0].name);

    let pickedFile;
    let fileValid = isValid;

    if (event.target.files && event.target.files.length === 1) {
      pickedFile = event.target.files[0];
      setFile(pickedFile);
      setIsValid(true);
      fileValid = true;
    } else {
      setIsValid(false);
      fileValid = false;
    }

    console.log("pickedFile:-");
    console.log(pickedFile);

    props.onInput(props.id, pickedFile, fileValid); // Remember-> #1 - Execution point of the function (in form-hook.js)
  };

  const pickImageHandler = () => {
    filePickerRef.current.click();
  };

  return (
    <div className="form-control">
      <input
        id={props.id}
        ref={filePickerRef}
        style={{ display: "none" }} // comment this line to see the file input tag
        type="file"
        accept=".jpg,.png,.jpeg"
        onChange={pickedHandler}
      />
      <div className={`image-upload ${props.center && "center"}`}>
        <div className="image-upload__preview">
          {/* <img src={previewUrl} alt="Preview" /> */}
          {previewUrl ? (
            <img src={previewUrl} alt="Preview" />
          ) : (
            <p>Please pick an image.</p>
          )}
        </div>
        <Button type="button" onClick={pickImageHandler}>
          PICK IMAGE
        </Button>
      </div>
      {!isValid && <p>{props.errorText}</p>}
    </div>
  );
};

export default ImageUpload;
