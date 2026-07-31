import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../utils/axios";



const MyJobs =()=>{


const [jobs,setJobs]=useState([]);

const navigate=useNavigate();





const fetchJobs=async()=>{


try{


const res =
await api.get(
"/api/jobs/my-jobs"
);



console.log(
"My Jobs:",
res.data
);



setJobs(
res.data.jobs || []
);



}

catch(error){


console.log(
"Error:",
error.response?.data || error
);


}


};





useEffect(()=>{


fetchJobs();


},[]);







return(

<>


<Navbar/>



<div
style={{
padding:"30px"
}}
>


<h1>
My Posted Jobs
</h1>



{

jobs.length===0 ?


<h3>
No jobs posted
</h3>



:


jobs.map((job)=>(



<div

key={job._id}

style={{

border:"1px solid #ccc",

padding:"20px",

margin:"20px 0",

borderRadius:"10px"

}}

>


<h2>
{job.title}
</h2>



<p>
Description:
{job.description}
</p>



<p>
Location:
{job.location}
</p>



<p>
Salary:
{job.salary}
</p>



<p>
Company:
{
job.company?.name
}
</p>



<p>
Status:
{
job.status
}
</p>





<button


onClick={()=>navigate(
`/job-applicants/${job._id}`
)}



style={{

background:"blue",

color:"white",

padding:"10px 15px",

border:"none",

borderRadius:"5px",

cursor:"pointer"

}}



>


View Applicants


</button>





</div>


))


}



</div>


</>

);


};



export default MyJobs;