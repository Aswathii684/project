import React,{useEffect,useState} from "react";
import Navbar from "../components/Navbar";
import api from "../utils/axios";



const RecruiterDashboard = ()=>{


const [dashboard,setDashboard]=useState({

    totalJobs:0,

    totalApplications:0

});



const fetchDashboard = async()=>{


try{


const token = localStorage.getItem("token");



const response = await api.get(

"/api/dashboard/recruiter",

{

headers:{

Authorization:`Bearer ${token}`

}

}

);



console.log(
"Dashboard:",
response.data
);



setDashboard(
response.data.dashboard
);



}

catch(error){

console.log(

"Dashboard Error:",

error.response?.data || error

);

}


};




useEffect(()=>{

fetchDashboard();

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
Recruiter Dashboard
</h1>



<div
style={{
display:"flex",
gap:"30px",
marginTop:"30px"
}}
>



<div
style={{
border:"1px solid #ccc",
padding:"25px",
borderRadius:"10px"
}}
>


<h3>
Total Jobs
</h3>


<h1>
{dashboard.totalJobs}
</h1>


</div>





<div
style={{
border:"1px solid #ccc",
padding:"25px",
borderRadius:"10px"
}}
>


<h3>
Total Applications
</h3>


<h1>
{dashboard.totalApplications}
</h1>


</div>



</div>


</div>


</>

);


};


export default RecruiterDashboard;