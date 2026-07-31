import React, { useContext, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../utils/axios";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user, login } = useContext(AuthContext);

  const [form, setForm] = useState({
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills?.join(", ") || "",
    education: user?.profile?.education || "",
    experience: user?.profile?.experience || "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.put("/api/users/profile", {
        fullName: user.fullName,
        phone: user.phone,
        profile: {
          bio: form.bio,
          skills: form.skills
            .split(",")
            .map((item) => item.trim()),
          education: form.education,
          experience: form.experience,
        },
      });

      login(res.data.user, localStorage.getItem("token"));

      alert("Profile Updated Successfully");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to update profile"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          width: "500px",
          margin: "40px auto",
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>Student Profile</h2>

        <form onSubmit={submit}>
          <textarea
            name="bio"
            placeholder="Bio"
            value={form.bio}
            onChange={handleChange}
            rows="4"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <input
            type="text"
            name="skills"
            placeholder="React, Node, MongoDB"
            value={form.skills}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <input
            type="text"
            name="education"
            placeholder="Education"
            value={form.education}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <input
            type="text"
            name="experience"
            placeholder="Experience"
            value={form.experience}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "20px",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Update Profile
          </button>
        </form>
      </div>
    </>
  );
};

export default Profile;