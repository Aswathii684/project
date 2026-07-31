import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../utils/axios";

const MyCompanies = () => {
  const [companies, setCompanies] = useState([]);

  const fetchCompanies = async () => {
    try {
      const res = await api.get("/api/companies/my-companies");
      setCompanies(res.data.companies);
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message || "Failed to load companies"
      );
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  return (
    <>
      <Navbar />

      <div
        style={{
          width: "800px",
          margin: "40px auto",
        }}
      >
        <h1>My Companies</h1>

        {companies.length === 0 ? (
          <h3>No companies found.</h3>
        ) : (
          companies.map((company) => (
            <div
              key={company._id}
              style={{
                border: "1px solid #ddd",
                padding: "20px",
                marginBottom: "20px",
                borderRadius: "8px",
              }}
            >
              <h2>{company.name}</h2>

              <p>
                <b>Description:</b> {company.description}
              </p>

              <p>
                <b>Website:</b> {company.website}
              </p>

              <p>
                <b>Location:</b> {company.location}
              </p>

              {company.logo && (
                <img
                  src={company.logo}
                  alt={company.name}
                  width="120"
                />
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default MyCompanies;