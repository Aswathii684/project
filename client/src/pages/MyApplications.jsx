import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../utils/axios";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await api.get("/api/applications/my-applications");

      setApplications(res.data.applications);
    } catch (error) {
      console.log(error);
      alert("Failed to load applications");
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          width: "90%",
          margin: "30px auto",
        }}
      >
        <h2>My Applications</h2>

        {applications.length === 0 ? (
          <h3>No Applications Found</h3>
        ) : (
          <table
            border="1"
            cellPadding="10"
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th>Job</th>
                <th>Company</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>{app.job?.title}</td>

                  <td>{app.company?.name}</td>

                  <td>{app.status}</td>

                  <td>
                    {new Date(app.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default MyApplications;