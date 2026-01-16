import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import homeStyle from "./Home.module.css";
import { GlobalContext } from "../../context/Context";

const fetchDataFromBackend = () => {
  return [
    { id: 1, text: "Frontend Developer – React", url: "https://example.com/1" },
    { id: 2, text: "Backend Engineer – Python", url: "https://example.com/2" },
    {
      id: 3,
      text: "Government Job Openings 2025",
      url: "https://example.com/3",
    },
  ];
};

const Home = () => {
  const { user } = useContext(GlobalContext);
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(fetchDataFromBackend());
  }, []);

  return (
    <div className={homeStyle.pageFrame}>
      <div className={homeStyle.pageContainer}>
        <div className={homeStyle.heroSection}>
          <h1 className={homeStyle.mainTitle}>Unlock Your Dream Career 🚀</h1>
          <p className={homeStyle.subTitle}>
            Explore top Tech, Non-Tech & Government job opportunities curated
            for you.
          </p>

          <div className={homeStyle.jobType}>
            <span className={homeStyle.chip}>Technical Jobs</span>
            <span className={homeStyle.chip}>Non-Tech Jobs</span>
            <Link to="/itjobs" className={homeStyle.chipPrimary}>
              IT Jobs
            </Link>
            <span className={homeStyle.chip}>HR Jobs</span>
            <Link to="/govtjobs" className={homeStyle.chipPrimary}>
              Government Jobs
            </Link>
          </div>
        </div>

        <div className={homeStyle.bodyContainer}>
          <div className={homeStyle.glassCard}>
            <h2 className={homeStyle.sectionTitle}>Hiring Companies</h2>

            <div className={homeStyle.companyGrid}>
              {[
                "Google",
                "Amazon",
                "TCS",
                "IBM",
                "Meta",
                "Cognizant",
                "Accenture",
                "Tech Mahindra",
              ].map((company) => (
                <span key={company} className={homeStyle.companyBadge}>
                  {company}
                </span>
              ))}
            </div>
          </div>

          <div className={homeStyle.glassCard}>
            <h2 className={homeStyle.sectionTitle}>Direct Job Links</h2>

            <ul className={homeStyle.linkList}>
              {data.map((item) => (
                <li key={item.id}>
                  <a href={item.url} target="_blank" rel="noreferrer">
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
