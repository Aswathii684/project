import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../utils/axios";
import { AuthContext } from "../context/AuthContext";


const Login = () => {

  const navigate = useNavigate();

  const { login } = useContext(AuthContext);


  const [formData, setFormData] = useState({

    email: "",
    password: "",
    role: "student",

  });


  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();


    try {

      const res = await api.post(
        "/api/auth/login",
        formData
      );


      console.log(
        "Login Response:",
        res.data
      );


      login(
        res.data.user,
        res.data.token
      );


      alert(res.data.message);



      if(res.data.user.role === "recruiter"){

        navigate("/recruiter-dashboard");

      }
      else if(res.data.user.role === "admin"){

        navigate("/admin");

      }
      else{

        navigate("/jobs");

      }



    }
    catch(error){

      console.log(error);


      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    }

  };



  return (

    <>

    <Navbar />


    <div
      style={{
        width:"400px",
        margin:"50px auto",
        padding:"30px",
        border:"1px solid #ccc",
        borderRadius:"10px"
      }}
    >

      <h2>Login</h2>


      <form onSubmit={handleSubmit}>


        <input

          type="email"

          name="email"

          placeholder="Email"

          value={formData.email}

          onChange={handleChange}

          required

          style={{
            width:"100%",
            padding:"10px",
            marginBottom:"15px"
          }}

        />



        <input

          type="password"

          name="password"

          placeholder="Password"

          value={formData.password}

          onChange={handleChange}

          required

          style={{
            width:"100%",
            padding:"10px",
            marginBottom:"15px"
          }}

        />



        <select

          name="role"

          value={formData.role}

          onChange={handleChange}

          style={{
            width:"100%",
            padding:"10px",
            marginBottom:"20px"
          }}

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




        <button

          type="submit"

          style={{
            width:"100%",
            padding:"10px",
            background:"#2563eb",
            color:"white",
            border:"none",
            cursor:"pointer"
          }}

        >

          Login

        </button>


      </form>


    </div>


    </>

  );

};


export default Login;