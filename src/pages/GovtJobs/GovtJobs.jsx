import React from "react";
import govtStyle from "./GovtJobs.module.css";

const GovtJobs = () => {
  return (
    <div className={`${govtStyle.pageFrame}`}>
      <div className={`${govtStyle.pageContainer}`}>
        <div
          className={govtStyle.helloText}
          style={{ display: "flex", flexDirection: "row" }}
        ></div>
        <div className={govtStyle.bodyContainer} style={{ display: "flex" }}>
          <div
            className={`${govtStyle.coloredBackground}`}
            style={{ border: "1px solid red" }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default GovtJobs;
