import multer from "multer";
import { v4 as uuidv4 } from "uuid";

const MIME_TYPE_MAP = {
  "image/png": "png",
  "image/jpeg": "jpeg",
  "image/jpg": "jpg",
};

export const fileUpload = multer({
  limits: 500000,
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, "uploads/images");
    },
    filename: (req, file, cb) => {
      // console.log("file:-"); console.log(file);
      const ext = MIME_TYPE_MAP[file.mimetype];
      cb(null, `${uuidv4()}.${ext}`);
      // OR cb(null, uuidv4() + '.' + ext)
    },
  }),
  fileFilter: (req, file, cb) => {
    const isValid = !!MIME_TYPE_MAP[file.mimetype]; // `!!` does implicit type casting of undefined(null) to boolean(true/false)
    let error = isValid ? null : new Error("Invalid mime type!");
    cb(error, isValid);
  },
});

// export { fileUpload };
// // export default fileUpload;
