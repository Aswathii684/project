import React, { useState } from "react";
import Navbar from "../components/Navbar";
import api from "../utils/axios";

const Register = () => {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    role: "student"
  });


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await api.post(
        "/api/auth/register",
        formData
      );

      console.log("Registration Success:", res.data);

      alert("Registration Successful");

      setFormData({
        fullName: "",
        email: "",
        password: "",
        phone: "",
        role: "student"
      });

    } catch (error) {

      console.log(
        "Registration Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message || "Registration Failed"
      );

    }
  };


  return (
    <>
      <Navbar />

      <div>
        <h1>Register</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <br /><br />


          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <br /><br />


          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <br /><br />


          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <br /><br />


          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
          >

            <option value="student">
              Student
            </option>

            <option value="recruiter">
              Recruiter
            </option>

            <option value="admin">
              Admin
            </option>

          </select>

          <br /><br />


          <button type="submit">
            Register
          </button>

        </form>

      </div>
    </>
  );
};

export default Register;