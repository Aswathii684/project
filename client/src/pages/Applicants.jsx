import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

const Applicants = () => {

  const { jobId } = useParams();

  const [applications, setApplications] = useState([]);


  const getApplicants = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/api/applications/job/${jobId}`,
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      setApplications(res.data);

    } catch(error) {
      console.log(error);
    }

  };


  const updateStatus = async(id,status)=>{

    try{

      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/applications/status/${id}`,
        {
          status
        },
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      getApplicants();

    }catch(error){
      console.log(error);
    }

  };


  useEffect(()=>{
    getApplicants();
  },[]);



  return (

    <>
      <Navbar />

      <div style={{padding:"20px"}}>

        <h1>
          Applicants
        </h1>


        {
          applications.length === 0 ?

          <p>
            No applicants found
          </p>


          :

          applications.map((app)=>(

            <div
            key={app._id}
            style={{
              border:"1px solid gray",
              padding:"15px",
              margin:"15px"
            }}
            >

              <h3>
                {app.student?.name}
              </h3>

              <p>
                Email: {app.student?.email}
              </p>

              <p>
                Status: {app.status}
              </p>


              <button
              onClick={()=>
                updateStatus(app._id,"Accepted")
              }
              >
                Accept
              </button>


              <button
              onClick={()=>
                updateStatus(app._id,"Rejected")
              }
              >
                Reject
              </button>


            </div>

          ))

        }


      </div>

    </>

  );

};


export default Applicants;