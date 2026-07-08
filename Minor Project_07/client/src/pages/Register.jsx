import { useState } from "react";
import API from "../services/api";

function Register() {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleRegister = async () => {

    try {

      await API.post("/auth/register", {
        name,
        email,
        password,
      });

      alert("Registration Successful");

    } catch (error) {
        if (error.response) {
            alert(error.response.data.message);
        } else {
            alert("Cannot connect to the Backend Server");
            console.error(error);
        }

    }

  };

  return (
    <div className="register">

      <h2>Register</h2>

      <label htmlFor="name">Enter Your Name : </label>
      <input
        id="name"
        type="text"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <label htmlFor="email_id">Enter Your Email-ID : </label>
      <input
        id="email_id"
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <label htmlFor="password">Enter Password : </label>
      <input
        id="password"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>
        Register
      </button>

    </div>
  );
}

export default Register;