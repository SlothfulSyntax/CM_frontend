/**
 * Created by - Ashish Dewangan on 22-05-2024
 * Reason - To specify API calling methods
 */
import notificationObject from "../components/Widgets/Notification/Notification";
import API from "./api";
/**Code Commented by Tejasve on 26-05-2024
 * Reason - Code Not in use imported for trying purpose only
 */
// import {baseURL} from "./config";
/**End of Code Commented by Tejasve on 26-05-2024
 * Reason - Code Not in use imported for trying purpose only
 */

/**
 * Added by - Ashish Dewangan on 22-05-2024
 * Reason - To post login details
 */
export const login = async (userDetails) => {
  const response = await API.post(`/login/`, userDetails, {
    headers: {
      "Content-Type": "application/json",
    },
  }).catch((err) => console.log(err));
  if (response.response) {
    if (response.response.status == 404) {
      notificationObject.error(response.response.data);
      console.log(response.response.data);
    }
    if (response.response.status == 401) {
      notificationObject.error(response.response.data);
      console.log(response.response.data);
    }
    return {};
  } else {
    if (response.status == 200) {
      return response ? response.data : {};
    }
  }
};
/**
 * End of code addition by - Ashish Dewangan on 22-05-2024
 * Reason - To post login details
 */

/**
 * Added by - Ashish Dewangan on 22-05-2024
 * Reason - To get user details
 */
export const userDetails = async (access) => {
  const response = await API.get(`/user/`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${access}`,
    },
  }).catch((err) => console.log(err));
  if (response.response) {
    if (response.response.status == 401) {
      console.log(response.response.data);
    }
    return {};
  } else {
    if (response.status == 200) {
      return response ? response.data : {};
    }
  }
};
/**
 * End of code addition by - Ashish Dewangan on 22-05-2024
 * Reason - To get user details
 */

/**
 * Added by - Ashish Dewangan on 22-05-2024
 * Reason - To get new access token using refresh token
 */

export const refresh = async () => {
  const data = {
    refresh_token: localStorage.getItem("refresh"),
  };
  const response = await API.post(`/refresh/`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  }).catch((err) => console.log(err));
  if (response.response) {
    if (response.response.status != 200) {
      console.log(response.response.data);
      localStorage.clear();
    }
    return {};
  } else {
    if (response.status == 200) {
      return response ? response.data : {};
    }
  }
};
/**
 * End of code addition by - Ashish Dewangan on 22-05-2024
 * Reason - To get new access token using refresh token
 */

/**
 * Added by - Ashish Dewangan on 23-05-2024
 * Reason - To post login details
 */
export const signup = async (userDetails) => {
  const response = await API.post(`/signup/`, userDetails, {
    headers: {
      "Content-Type": "application/json",
    },
  }).catch((err) => console.log(err));
  if (response.response) {
    if (response.response.status == 500) {
      notificationObject.error(response.response.data);
    }
    return {};
  } else {
    if (response.status == 200) {
      return response ? response.data : {};
    }
  }
};
/**
 * End of code addition by - Ashish Dewangan on 23-05-2024
 * Reason - To post login details
 */

/**Code Added By Tejasve Gupta on 26-05-2024
 * Reason - Functionality of forgot Password
 */
export const sendOtpApi = async (value) => {
  const response = await API.post(
    `/send-otp/`,
    { postFor: "email", data: value },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  ).catch((err) => console.log(err));
  return response ? response.data : {};
};

export const verifyOtpApi = async (value) => {
  try {
    const response = await API.post("/verify-otp/", {
      postFor: "otp",
      data: value,
    });
    return response.data;
  } catch (error) {
    return { error: error.message };
  }
};

export const updatePasswordApi = async (value) => {
  const response = await API.put(`/update-password/`, value, {
    headers: {
      "Content-Type": "application/json",
    },
  }).catch((err) => console.log(err));
  return response ? response.data : {};
};
/**End of Code Added By Tejasve Gupta on 26-05-2024
 * Reason - Functionality of forgot Password
 */

export const fetchJobListings = async () => {
  try {
    const response = await API.get("/it-jobs/", {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching job listings:", error);
    return [];
  }
};

export const particularJobDetails = async (id) => {
  try {
    const response = await API.get(`particular-job-details/${id}/`, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching job details:", error);
    return null;
  }
};
