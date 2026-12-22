import { createContext, useContext } from "react";

// What every field in a form can use:
//   errors        { path: message }, see utils/validate.js
//   socialLinks   the saved social links, to choose from
//   setUploading  locks the form while an image is uploading
export const FormContext = createContext(null);

export const useFormContext = () => useContext(FormContext);
