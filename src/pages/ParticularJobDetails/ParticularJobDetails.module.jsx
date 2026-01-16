import React, { useEffect, useState } from "react";
import itStyles from "./ParticularJobDetails.module.css";
import Home from "../Home/Home";
import { fetchJobListings } from "../../Api/services";
import { baseURL } from "../../Api/config";

const ParticularJobDetails = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const jobListings = await fetchJobListings();
        setData(jobListings);
      } catch (error) {
        setError(error.message || "Failed to fetch job listings");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className={`${itStyles.pageFrame}`}>
      <div className={itStyles.titleText}>Job Listings</div>
      <div className={`${itStyles.pageContainer}`}>
        <div
          className={`${itStyles.coloredBackground}`}
          style={{ border: "0.5px solid red" }}
        >
          <div
            className={itStyles.vacancies}
            style={{ border: "2px solid green" }}
          >
            {data.length > 0 ? (
              <ul>
                {data.map((item) => (
                  <div key={item.id} style={{ marginBottom: "2px" }}>
                    <label
                      className={itStyles.companyTitle}
                      style={{
                        border: "1px solid red",
                        justifyContent: "flex-start",
                        alignItems: "baseline",
                      }}
                    >
                      Comapany - {item.company_name}
                    </label>
                    <label
                      className={itStyles.companyTitle}
                      style={{
                        border: "1px solid red",
                        justifyContent: "flex-start",
                        alignItems: "baseline",
                      }}
                    >
                      Position - {item.position}
                    </label>
                    <label
                      className={itStyles.companyTitle}
                      style={{
                        border: "1px solid red",
                        justifyContent: "flex-start",
                        alignItems: "baseline",
                      }}
                    >
                      EOP - {item.experience}
                    </label>
                    <div
                      className={itStyles.vacancyBody}
                      style={{ border: "1px solid blue" }}
                    >
                      <img
                        src={baseURL + item.image}
                        alt={item.company_name}
                        style={{ width: "150px", height: "150px" }}
                      />
                      <div
                        className={itStyles.descLink}
                        style={{ border: "2px solid purple" }}
                      >
                        <strong>About Company</strong>
                        <p>{item.description}</p>
                        <a
                          href={item.apply_link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Apply Here
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </ul>
            ) : (
              <p>No job listings available</p>
            )}
          </div>
        </div>
        <div
          className={itStyles.expVacancies}
          style={{ border: "1px solid black" }}
        >
          <div className={itStyles.titleText}>
            Jobs Listings For Experienced Candidates
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParticularJobDetails;
