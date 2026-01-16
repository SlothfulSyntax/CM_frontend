/**
 * Created by - Ashish on 22-05-2024
 * Reason - for storing global states
 */
import { useState, useEffect } from "react";
import { createContext } from "react";
import { useLocation } from "react-router-dom";
import { refresh, userDetails } from "../Api/services";

export const GlobalContext = createContext();

export default function Context(props) {
  const location = useLocation();

  const [user, setUser] = useState({});

  /**
   * Added by - Ashish Dewangan on 22-05-2024
   * Reason - On refresh get user details from backend
   */
  useEffect(() => {
    var access = localStorage.getItem("access");
    if (access) {
      getUserDetails(access);
    } else {
      localStorage.clear();
    }
  }, []);
  /**
   * End of code addition by - Ashish Dewangan on 22-05-2024
   * Reason - On refresh get user details from backend
   */

  /**
   * Added by - Ashish Dewangan on 22-05-2024
   * Reason - calling api to get user details
   */
  const getUserDetails = async (access) => {
    const response = await userDetails(access);
    if (response.user) {
      setUser(response.user);
    } else {
      const response = await refresh();
      if (response.refresh) {
        localStorage.setItem("access", response.access);
        getUserDetails(response.access);
      }
    }
  };
  /**
   * End of code addition by - Ashish Dewangan on 22-05-2024
   * Reason - calling api to get user details
   */

  return (
    <>
      <GlobalContext.Provider
        value={{
          user,
          setUser,
        }}
      >
        {props.children}
      </GlobalContext.Provider>
    </>
  );
}
