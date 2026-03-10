import "./Contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useState } from "react";

function Contact() {

const [formData,setFormData] = useState({
name:"",
email:"",
phone:"",
message:""
});

const handleChange = (e)=>{

setFormData({
...formData,
[e.target.name]:e.target.value
});

};


/* SEND MESSAGE */

const handleSubmit = async (e)=>{

e.preventDefault();

/* CHECK LOGIN */

const loginPhone = localStorage.getItem("userPhone");

if(!loginPhone){

alert("Please login first");
return;

}

/* CHECK PHONE MATCH */

const enteredPhone = "+91"+formData.phone;

if(loginPhone !== enteredPhone){

alert("Enter login phone number only");
return;

}

/* VALIDATION */

if(
!formData.name ||
!formData.email ||
formData.phone.length !== 10 ||
!formData.message
){

alert("Enter valid details");
return;

}


try{

const response = await fetch("http://localhost:5000/api/contact",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(formData)

});

const data = await response.json();

alert(data.message);

setFormData({
name:"",
email:"",
phone:"",
message:""
});

}catch(error){

alert("Failed to send message");

}

};


return (

<div className="contact-container">

<div className="contact-header">

<h1>Contact Us</h1>
<p>We are happy to help you</p>

</div>


<div className="contact-content">

<div className="contact-info">

<div className="info-card">
<FaMapMarkerAlt className="contact-icon"/>
<h3>Address</h3>
<p>Honey Harvest</p>
<p>Hyderabad</p>
</div>

<div className="info-card">
<FaPhoneAlt className="contact-icon"/>
<h3>Phone</h3>
<p>+91 6281317461</p>
</div>

<div className="info-card">
<FaEnvelope className="contact-icon"/>
<h3>Email</h3>
<p>support@honeyharvest.com</p>
</div>

</div>


<form className="contact-form" onSubmit={handleSubmit}>

<h2>Send Message</h2>

<input
type="text"
name="name"
placeholder="Full Name"
value={formData.name}
onChange={handleChange}
required
/>

<input
type="email"
name="email"
placeholder="Email"
value={formData.email}
onChange={handleChange}
required
/>

<input
type="text"
name="phone"
placeholder="Enter login phone number"
maxLength="10"
value={formData.phone}
onChange={(e)=>{

const value = e.target.value.replace(/\D/g,"");

setFormData({...formData,phone:value});

}}
required
/>

<textarea
name="message"
placeholder="Write your message"
value={formData.message}
onChange={handleChange}
required
></textarea>

<button type="submit">
Send Message
</button>

</form>

</div>

</div>

);

}

export default Contact;