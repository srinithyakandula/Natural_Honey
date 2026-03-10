import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import loginImage from "../assets/login-image.jpg";

function Login({ setIsLoggedIn }) {

  const navigate = useNavigate();
  useEffect(()=>{

const user = localStorage.getItem("userPhone");

if(user){
navigate("/");
}

},[]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");

  const [otp, setOtp] = useState(["","","","","",""]);
  const [showOtpBox, setShowOtpBox] = useState(false);
  const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState("");
  /* SEND OTP */
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!firstName || !lastName || phone.length !== 10) {
      alert("Enter valid details");
      return;
    }

    const fullPhone = "+91" + phone;

    try {

      const res = await fetch("http://localhost:5000/api/otp/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          mobile: fullPhone
        })
      });

      const data = await res.json();

      setMessage(data.message);
      setMessageType(res.ok ? "success" : "error");

      if (res.ok) {
        setShowOtpBox(true);
      }

    } catch (error) {

      console.error(error);
      alert("Failed to send OTP");

    }

  };


  /* OTP INPUT CHANGE */
  const handleOtpChange = (element, index) => {

    if (isNaN(element.value)) return;

    let newOtp = [...otp];
    newOtp[index] = element.value;

    setOtp(newOtp);

    // move next
    if (element.value !== "" && element.nextSibling) {
      element.nextSibling.focus();
    }

  };


  /* BACKSPACE MOVE */
  const handleKeyDown = (e, index) => {

    if (e.key === "Backspace" && !otp[index] && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }

  };


  /* VERIFY OTP */
  const verifyOtp = async () => {

    const otpValue = otp.join("");
    const fullPhone = "+91" + phone;

    if (otpValue.length !== 6) {
      alert("Enter 6 digit OTP");
      return;
    }

    try {

      const res = await fetch("http://localhost:5000/api/otp/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          mobile: fullPhone,
          otp: otpValue
        })
      });

      const data = await res.json();

      setMessage(data.message);
      setMessageType(res.ok ? "success" : "error");

      if (res.ok) {

        // SAVE LOGIN PHONE
        localStorage.setItem("userPhone", fullPhone);

        setIsLoggedIn(true);

        navigate("/");

      }

    } catch (error) {

      console.error(error);
      alert("OTP verification failed");

    }

  };


  return (

    <div className="login-container">

      <div className="login-box">

        {/* LEFT IMAGE */}
        <div className="login-image">
          <img src={loginImage} alt="login"/>
        </div>


        {/* RIGHT FORM */}
        <div className="login-form">

          <h2>Login</h2>

          {!showOtpBox ? (

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e)=>setFirstName(e.target.value)}
              />

              <input
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={(e)=>setLastName(e.target.value)}
              />

              <div className="phone-box">

                <span className="country-code">+91</span>

                <input
                  type="tel"
                  placeholder="Enter 10 digit number"
                  maxLength="10"
                  value={phone}
                  onChange={(e)=>{

                    const value = e.target.value.replace(/\D/g,"");
                    setPhone(value);

                  }}
                />

              </div>

              <button type="submit">
                Send OTP
              </button>

            </form>

          ) : (

            <div className="otp-section">

              <p>Enter OTP sent to +91 {phone}</p>

              <div className="otp-boxes">

                {otp.map((data,index)=>{

                  return(

                    <input
                      key={index}
                      type="text"
                      maxLength="1"
                      value={data}
                      onChange={(e)=>handleOtpChange(e.target,index)}
                      onKeyDown={(e)=>handleKeyDown(e,index)}
                    />

                  )

                })}

              </div>

              <button onClick={verifyOtp}>
                Verify OTP
              </button>

            </div>

          )}

        </div>

      </div>

    </div>

  );

}

export default Login;