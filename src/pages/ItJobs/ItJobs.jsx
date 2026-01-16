import React, { useEffect, useState } from "react";
import itStyles from "./ItJobs.module.css";
import { fetchJobListings } from "../../Api/services";
import { baseURL } from "../../Api/config";
import { useNavigate } from "react-router-dom";

const ItJobs = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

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

  const handleApplyClick = (id) => {
    navigate(`/ParticularJobDetails`);
  };

  if (loading) return <p className={itStyles.stateText}>Loading jobs...</p>;
  if (error) return <p className={itStyles.stateText}>Error: {error}</p>;

  return (
    <div className={itStyles.pageFrame}>
      <div className={itStyles.pageContainer}>
        <h1 className={itStyles.pageTitle}>IT Job Openings</h1>

        <div className={itStyles.layout}>
          {/* LEFT – JOB LIST */}
          <div className={itStyles.jobsSection}>
            {data.length > 0 ? (
              data.map((item) => (
                <div key={item.id} className={itStyles.jobCard}>
                  <div className={itStyles.jobHeader}>
                    <img
                      src={baseURL + item.image}
                      alt={item.company_name}
                      className={itStyles.companyLogo}
                    />

                    <div>
                      <h3>{item.position}</h3>
                      <p className={itStyles.companyName}>
                        {item.company_name}
                      </p>
                      <span className={itStyles.expBadge}>
                        Experience: {item.experience}
                      </span>
                    </div>
                  </div>

                  <p className={itStyles.jobDesc}>{item.description}</p>

                  <div className={itStyles.cardFooter}>
                    <button
                      className={itStyles.applyButton}
                      onClick={() => handleApplyClick(item.id)}
                    >
                      Apply Now →
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className={itStyles.stateText}>No job listings available</p>
            )}
          </div>

          {/* RIGHT – QUICK LINKS */}
          <div className={itStyles.sidePanel}>
            <h2>Quick Filters</h2>
            <ul>
              <li>Frontend Developer</li>
              <li>Backend Developer</li>
              <li>Python Jobs</li>
              <li>React Jobs</li>
              <li>Remote IT Jobs</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItJobs;
