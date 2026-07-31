import React, {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../utils/axios";


const RecruiterApplicants =()=>{


const {jobId}=useParams();


const [applications,setApplications]=useState([]);





const fetchApplicants=async()=>{


try{


const res =
await api.get(
`/api/applications/job/${jobId}`
);


console.log(res.data);


setApplications(
res.data.applications
);



}
catch(error){

console.log(
error.response?.data || error
);

}


};





useEffect(()=>{

fetchApplicants();

},[]);







const updateStatus=async(id,status)=>{


try{


await api.put(

`/api/applications/status/${id}`,

{
status
}

);



alert(
"Application updated"
);



fetchApplicants();



}
catch(error){


console.log(
error.response?.data || error
);


}


};





return(

<>


<Navbar/>


<div
style={{
padding:"30px"
}}
>


<h1>
Applicants
</h1>



{
applications.length===0 ?


<h3>
No applicants found
</h3>


:

applications.map((app)=>(


<div

key={app._id}

style={{

border:"1px solid gray",

padding:"20px",

margin:"20px",

borderRadius:"10px"

}}

>


<h2>

{app.applicant?.fullName}

</h2>



<p>

Email:
{app.applicant?.email}

</p>



<p>

Skills:

{
app.applicant?.profile?.skills?.join(", ")
}

</p>



<p>

Cover Letter:

{app.coverLetter}

</p>




<p>

Status:

{app.status}

</p>




<button

onClick={()=>updateStatus(
app._id,
"accepted"
)}

style={{
background:"green",
color:"white",
marginRight:"10px"
}}

>

Accept

</button>





<button

onClick={()=>updateStatus(
app._id,
"rejected"
)}

style={{
background:"red",
color:"white"
}}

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


export default RecruiterApplicants;