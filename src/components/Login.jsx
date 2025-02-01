import React, { useState } from "react";
import Header from "./Header";
// import { CiUser } from "react-icons/ci";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import { useFormik } from "formik";
import { basicsSchema } from "../utils/validate";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../utils/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const onClick = () => {
  console.log("submitted");
};

const Login = () => {
  const dispatch = useDispatch();
  const [isSignInForm, setIsSignInForm] = useState(true);
  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleButtonClick,
  } = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
    },
    validationSchema: basicsSchema,
    onClick,
  });

  console.log(errors);

  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };

  const formHandle = (e) => {
    e.preventDefault();
    if (!errors) return;
    const { email, password, username } = values; // Destructure values from Formik's state

    //Sign in / Sign Up
    if (!isSignInForm) {
      // Sign Up Logic

      createUserWithEmailAndPassword(auth, email, password, username)
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          updateProfile(user, {
            displayName: username,
            photoURL:
              "https://i.pinimg.com/736x/16/b9/fa/16b9facaa83c3c9dd1e961c79d9c604d.jpg",
          })
            .then(() => {
              // Profile updated!
              // console.log(user);
              const { uid, email, displayName, photoURL } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                })
              );
            })
            .catch((error) => {
              console.log(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          console.error(errorCode + "-" + errorMessage);
        });
    } else {
      // Sign In Logic
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          const user = userCredential.user;
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          console.error(errorCode + "-" + errorMessage);
        });
    }
  };

  return (
    <div className="w-full min-h-screen">
      <Header />
      <div className="flex w-full min-h-screen items-center justify-center">
        <form
          onSubmit={formHandle}
          action=""
          className="flex flex-col gap-6  py-8 px-4 rounded-3xl border-2 border-green"
        >
          <p className="text-green text-xl font-bold">
            {isSignInForm ? "Sign In" : "Sign Up"}
          </p>
          {!isSignInForm && (
            <div>
              <div
                className={`${
                  errors.username && touched.username
                    ? "border-red"
                    : "border-green"
                } inputBox`}
              >
                <FaRegUser className="text-green text-xl font-extrabold" />
                <svg
                  className="h-[25px] w-[1px] rounded-full text-green bg-green"
                  viewBox="0 0 1 54"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line x1="0.5" x2="0.5" y2="54" stroke="black" />
                </svg>

                <input
                  type="text"
                  value={values.username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  name="username"
                  placeholder="Username"
                  className="placeholder:text-green bg-none outline-none text-green"
                />
              </div>
              {errors.username && touched.username && (
                <p className="text-red text-[13px] mt-1">{errors.username}</p>
              )}
            </div>
          )}

          <div>
            <div
              className={`${
                errors.email && touched.email ? "border-red" : "border-green"
              } inputBox`}
            >
              <MdOutlineEmail className={`text-green text-xl font-extrabold`} />
              <svg
                className="h-[25px] w-[1px] rounded-full text-green bg-green"
                viewBox="0 0 1 54"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="0.5" x2="0.5" y2="54" stroke="black" />
              </svg>

              <input
                type="email"
                onBlur={handleBlur}
                name="email"
                value={values.email}
                onChange={handleChange}
                placeholder="Email or Phone number"
                className="placeholder:text-green bg-none outline-none text-green"
              />
            </div>
            {errors.email && touched.email && (
              <p className="text-red text-[13px] mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <div
              className={`${
                errors.password && touched.password
                  ? "border-red"
                  : "border-green"
              } inputBox`}
            >
              <FaLock className={`text-green text-xl font-extrabold`} />
              <svg
                className="h-[25px] w-[1px] rounded-full text-green bg-green"
                viewBox="0 0 1 54"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="0.5" x2="0.5" y2="54" stroke="black" />
              </svg>

              <input
                type="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                name="password"
                placeholder="Password"
                className="placeholder:text-green bg-none outline-none text-green"
              />
            </div>
            {errors.password && touched.password && (
              <p className="text-red text-[13px] mt-1">{errors.password}</p>
            )}
          </div>

          <div className="flexCenter">
            <button
              className="text-green bg-white w-32 font-semibold rounded-full py-2"
              onClick={handleButtonClick}
            >
              {isSignInForm ? "Sign In" : "Sign Up"}
            </button>
          </div>

          <p className="text-green cursor-pointer" onClick={toggleSignInForm}>
            {isSignInForm
              ? "New to ProVibes? Sign Up Now"
              : "Already registerd. Sign In Now"}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
