import * as yup from "yup";

const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/;
const usernameRegex = /^[a-zA-Z][a-zA-Z0-9_]{4,}$/;

export const basicsSchema = yup.object().shape({
  email: yup.string().email("Please enter a vaild email").required("Required"),

  //username
  // username: yup.string().min(5),
  username: yup
    .string()
    .min(5)
    .matches(usernameRegex, { message: "Please enter a valid username" }),

  // password
  password: yup
    .string()
    .min(5)
    .matches(passwordRegex, { message: "Please create a stronger password" })
    .required("Required"),
});
