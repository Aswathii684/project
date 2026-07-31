import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../utils/axios";


const CreateCompany = () => {


  const navigate = useNavigate();


  const [formData, setFormData] = useState({

    name: "",
    description: "",
    website: "",
    location: "",
    logo: ""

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

        "/api/companies",

        formData

      );



      console.log(res.data);



      alert(
        "Company created successfully"
      );



      navigate("/create-job");



    }

    catch(error){


      console.log(
        error.response?.data || error
      );



      alert(

        error.response?.data?.message ||

        "Failed to create company"

      );


    }


  };






  return (

    <>


      <Navbar />



      <div

        style={{

          width:"500px",

          margin:"40px auto",

          padding:"25px",

          border:"1px solid #ddd",

          borderRadius:"10px"

        }}

      >


        <h2>
          Create Company
        </h2>




        <form onSubmit={handleSubmit}>


          <input

            type="text"

            name="name"

            placeholder="Company Name"

            value={formData.name}

            onChange={handleChange}

            required

          />


          <br/><br/>





          <textarea

            name="description"

            placeholder="Company Description"

            rows="5"

            value={formData.description}

            onChange={handleChange}

            required

          />



          <br/><br/>






          <input

            type="text"

            name="website"

            placeholder="Website (https://example.com)"

            value={formData.website}

            onChange={handleChange}

          />



          <br/><br/>







          <input

            type="text"

            name="location"

            placeholder="Company Location"

            value={formData.location}

            onChange={handleChange}

            required

          />



          <br/><br/>







          <input

            type="text"

            name="logo"

            placeholder="Logo URL"

            value={formData.logo}

            onChange={handleChange}

          />



          <br/><br/>







          <button

            type="submit"

            style={{

              background:"#2563eb",

              color:"white",

              padding:"10px 20px",

              border:"none",

              borderRadius:"5px",

              cursor:"pointer"

            }}

          >

            Create Company


          </button>




        </form>




      </div>


    </>

  );

};


export default CreateCompany;