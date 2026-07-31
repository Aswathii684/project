import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../utils/axios";
import { useNavigate } from "react-router-dom";



const CreateJob = () => {


const navigate = useNavigate();


const [companies,setCompanies] = useState([]);



const [formData,setFormData] = useState({

title:"",

description:"",

requirements:"",

salary:"",

experienceLevel:"",

location:"",

jobType:"Full-time",

position:"",

company:"",

applicationDeadline:""


});





// Get recruiter companies

useEffect(()=>{

fetchCompanies();

},[]);





const fetchCompanies = async()=>{


try{


const res = await api.get(

"/api/companies/my-companies"

);



console.log(
"Companies:",
res.data
);



setCompanies(
res.data.companies || []
);



}
catch(error){


console.log(
"Company Fetch Error:",
error.response?.data || error
);


}


};






const handleChange=(e)=>{


setFormData({

...formData,

[e.target.name]:e.target.value


});


};







const handleSubmit=async(e)=>{


e.preventDefault();


try{


const data={

...formData,

requirements:
formData.requirements
.split(",")
.map(item=>item.trim()),


salary:Number(formData.salary),


experienceLevel:
Number(formData.experienceLevel),


position:
Number(formData.position)


};




const res = await api.post(

"/api/jobs/create",

data

);




console.log(
res.data
);



alert(
"Job created successfully"
);



navigate("/my-jobs");



}
catch(error){


console.log(
"Create Job Error:",
error.response?.data || error
);



alert(

error.response?.data?.message ||

"Failed to create job"

);


}



};







return(

<>


<Navbar/>



<div
style={{
width:"600px",
margin:"40px auto",
border:"1px solid #ddd",
padding:"25px",
borderRadius:"10px"
}}
>


<h2>
Create Job
</h2>



<form onSubmit={handleSubmit}>


<input

type="text"

name="title"

placeholder="Job Title"

value={formData.title}

onChange={handleChange}

required

/>

<br/><br/>




<textarea

name="description"

placeholder="Job Description"

rows="5"

value={formData.description}

onChange={handleChange}

required

/>

<br/><br/>





<input

type="text"

name="requirements"

placeholder="Requirements (React, Node, MongoDB)"

value={formData.requirements}

onChange={handleChange}

/>


<br/><br/>





<input

type="number"

name="salary"

placeholder="Salary"

value={formData.salary}

onChange={handleChange}

required

/>


<br/><br/>





<input

type="number"

name="experienceLevel"

placeholder="Experience Level (Years)"

value={formData.experienceLevel}

onChange={handleChange}

/>


<br/><br/>





<input

type="text"

name="location"

placeholder="Location"

value={formData.location}

onChange={handleChange}

required

/>


<br/><br/>





<select

name="jobType"

value={formData.jobType}

onChange={handleChange}

>


<option>
Full-time
</option>


<option>
Part-time
</option>


<option>
Internship
</option>


<option>
Contract
</option>


</select>


<br/><br/>





<input

type="number"

name="position"

placeholder="Number of Openings"

value={formData.position}

onChange={handleChange}

/>


<br/><br/>





<select

name="company"

value={formData.company}

onChange={handleChange}

required

>


<option value="">

Select Company

</option>



{

companies.map((company)=>(


<option

key={company._id}

value={company._id}

>

{company.name}


</option>


))


}



</select>


<br/><br/>





<input

type="date"

name="applicationDeadline"

value={formData.applicationDeadline}

onChange={handleChange}

/>


<br/><br/>





<button type="submit">

Create Job

</button>




</form>


</div>



</>

);


};



export default CreateJob;