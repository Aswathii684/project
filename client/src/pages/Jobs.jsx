import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../utils/axios";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      const res = await api.get("/api/jobs");
      setJobs(res.data.jobs);
    } catch (error) {
      console.log(error);
      alert("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Apply for a job
  const applyJob = async (jobId) => {
    try {
      const res = await api.post(`/api/applications/apply/${jobId}`);

      alert(res.data.message);

      // Refresh jobs if needed
      fetchJobs();
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Unable to apply for this job."
      );
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Available Jobs</h1>

        {loading ? (
          <h3>Loading...</h3>
        ) : jobs.length === 0 ? (
          <h3>No Jobs Available</h3>
        ) : (
          jobs.map((job) => (
            <div
              key={job._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "20px",
                marginBottom: "20px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <h2>{job.title}</h2>

              <p>
                <strong>Company:</strong>{" "}
                {job.company?.name || "N/A"}
              </p>

              <p>
                <strong>Description:</strong>{" "}
                {job.description}
              </p>

              <p>
                <strong>Location:</strong>{" "}
                {job.location}
              </p>

              <p>
                <strong>Salary:</strong> ₹{job.salary}
              </p>

              <p>
                <strong>Experience:</strong>{" "}
                {job.experienceLevel} Years
              </p>

              <p>
                <strong>Job Type:</strong>{" "}
                {job.jobType}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {job.status}
              </p>

              {job.requirements &&
                job.requirements.length > 0 && (
                  <>
                    <strong>Requirements:</strong>

                    <ul>
                      {job.requirements.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </>
                )}

              <button
                onClick={() => applyJob(job._id)}
                style={{
                  marginTop: "10px",
                  padding: "10px 20px",
                  cursor: "pointer",
                  backgroundColor: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                }}
              >
                Apply Now
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Jobs;