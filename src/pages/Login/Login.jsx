/**
 * Created by - Ashish Dewangan on 22-05-2024
 * Reason - Created login page
 */
import { useContext, useEffect, useState } from "react";
import { FcGoogle } from "react-icons/fc";

import loginStyle from "./Login.module.css";
/**Code Commented by Tejasve on 26-05-2024
 * Reason - Code Not in use imported for trying purpose only
 */
import { useLocation, useNavigate } from "react-router-dom";
/**End of Code Commented by Tejasve on 26-05-2024
 * Reason - Code Not in use imported for trying purpose only
 */
import { login } from "../../Api/services";
import {
  checkIfMinimumThanMinValue,
  checkIsEmailInvalid,
  checkIsEmpty,
} from "../../utils/validations";

import { GlobalContext } from "../../context/Context";
import { Link } from "react-router-dom";
import notificationObject from "../../components/Widgets/Notification/Notification";

const Login = (props) => {
  const { user, setUser } = useContext(GlobalContext);
  const navigate = useNavigate();
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  /**
   * Added by - Ashish Dewangan on 22-05-2024
   * Reason - To navigate to home page if token does not exist
   */
  useEffect(() => {
    if (localStorage.getItem("access")) {
      navigate("/");
    }
  }, []);
  /**
   * End of addition by - Ashish Dewangan on 22-05-2024
   * Reason - To navigate to home page if token does not exist
   */

  /**
   * Added by - Ashish Dewangan on 22-05-2024
   * Reason - To validate input on blur
   */
  const isValidOnBlur = (input, value) => {
    if (input == "email") {
      if (checkIsEmpty(value)) {
        setEmailError("Please enter email address");
        return false;
      } else {
        if (checkIsEmailInvalid(value)) {
          setEmailError("Please type correct email format");
          return false;
        }
      }
    }
    if (input == "password") {
      if (checkIsEmpty(value)) {
        setPasswordError("Please enter password");
        return false;
      } else {
        if (checkIfMinimumThanMinValue(value, 8)) {
          setPasswordError("Password must contain 8 characters");
        }
      }
    }
  };
  /**
   * End of code by - Ashish Dewangan on 22-05-2024
   * Reason - To validate input on blur
   */

  /**
   * Added by - Ashish Dewangan on 22-05-2024
   * Reason - To validate input on form submit
   */
  const isValidOnSubmit = (data) => {
    if (checkIsEmpty(data.email)) {
      setEmailError("Please enter email address");
      return false;
    } else {
      if (checkIsEmailInvalid(data.email)) {
        setEmailError("Please type correct email format");
        return false;
      }
    }

    if (checkIsEmpty(data.password)) {
      setPasswordError("Please enter password");
      return false;
    } else {
      if (checkIfMinimumThanMinValue(data.password, 8)) {
        setPasswordError("Password must contain 8 characters");
      }
    }
    return true;
  };
  /**
   * End of code addition by - Ashish Dewangan on 22-05-2024
   * Reason - To validate input on form submit
   */

  /**
   * Added by - Ashish Dewangan on 22-05-2024
   * Reason - To post login details when user submits the form
   */
  const postLoginDetails = async (e) => {
    const data = {
      email: e.target.email.value,
      password: e.target.password.value,
    };
    if (isValidOnSubmit(data)) {
      const response = await login(data);
      console.log(response);

      if (response.refresh) {
        localStorage.setItem("refresh", response.refresh);
        localStorage.setItem("access", response.access);
        setUser(response.user);
        navigate("/");
      }
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    postLoginDetails(e);
  };

  /**
   * End of code addition by - Ashish Dewangan on 22-05-2024
   * Reason - To post login details when user submits the form
   */
  /**Code Added By Tejasve Gupta on 26-05-2024
   * Reason - UI design of Login PAge
   */

  return (
    <div className={`${loginStyle.pageFrame}`}>
      <div className={`${loginStyle.coloredBackground}`}>
        <div
          className={`${loginStyle.loginImage}`}
          style={{ color: "black" }}
        >
          <div className={`${loginStyle.imageText}`}>
            Hello! Welcome Back
            <div className={`${loginStyle.imageText2}`}>
              Have a smooth booking with us!
            </div>
          </div>
        </div>
        <div className={`${loginStyle.pageContainer}`}>
          <form onSubmit={handleSubmit}>
            <div className={`${loginStyle.formInputContainer}`}>
              <div className={`${loginStyle.inputLabel}`}>
                <span className={loginStyle.mandatoryField}>* </span>
                Enter Your Email
              </div>
              <input
                className={`${loginStyle.formInput}`}
                type="text"
                name="email"
                maxLength={50}
                onChange={() => setEmailError("")}
                onBlur={(e) => isValidOnBlur("email", e.target.value)}
              />
              <div className={`${loginStyle.formInputError}`}>{emailError}</div>
            </div>
            <div className={`${loginStyle.formInputContainer}`}>
              <div className={`${loginStyle.inputLabel}`}>
                <span className={loginStyle.mandatoryField}>* </span>
                Enter Password
              </div>
              <input
                className={`${loginStyle.formInput}`}
                type="password"
                autoComplete="new-password"
                name="password"
                maxLength={12}
                onChange={() => setPasswordError("")}
                onBlur={(e) => isValidOnBlur("password", e.target.value)}
              />
              <div className={`${loginStyle.formInputError}`}>
                {passwordError}
              </div>
            </div>
            <div className={`${loginStyle.formButtonContainer}`}>
              <input
                type="submit"
                value={"Login"}
                className={loginStyle.submitButton}
              />
            </div>
            <div className={`${loginStyle.textButtons}`}>
              <div style={{ marginBottom: "10px", marginTop: "10px" }}>
                <Link to="/forgotPassword">Forgot Password</Link>
              </div>
              <div style={{ marginBottom: "10px", marginTop: "5px" }}>
                <Link to="/signup">Click here to Register</Link>
              </div>
              <div
                className={`${loginStyle.googleSignup}`}
                style={{ marginTop: "10px", width: "50%" }}
              >
                <FcGoogle /> Sign-up with Google
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
/**End of Code Added By Tejasve Gupta on 26-05-2024
 * Reason - UI design of Login PAge
 */

export default Login;
