import logo from "./logo.svg";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword.jsx";

import ItJobs from "./pages/ItJobs/ItJobs.jsx";
import GovtJobs from "./pages/GovtJobs/GovtJobs.jsx";
import ParticularJobDetails from "./pages/ParticularJobDetails/ParticularJobDetails.module.jsx";

function App() {
  return (
    <div>
      <link
        rel="adyant"
        type="image/x-icon"
        href="frontend\src\assets\adyant.png"
      ></link>{" "}
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />{" "}
        <Route path="/login" element={<Login />} />{" "}
        <Route path="/signup" element={<Signup />} />{" "}
        <Route path="/forgotPassword" element={<ForgotPassword />} />{" "}
        <Route path="/itjobs" element={<ItJobs />} />{" "}
        <Route path="/govtjobs" element={<GovtJobs />} />{" "}
        <Route path="/ParticularJobDetails" element={<ParticularJobDetails /> } />{" "}

      </Routes>{" "}
      <Footer />
    </div>
  );
}

export default App;
