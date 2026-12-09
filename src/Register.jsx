import { useState } from "react";

export default function Register({ handleScreen }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleEmail = (value) => {
    setEmail(value);
  };

  const handlePassword = (value) => {
    setPassword(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(data.message);
      } else {
        setMessage(data.error || data.message || "Registration failed.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong.");
    }
  };

  return (
    <>
      <h1>Create Account</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => {
            handleEmail(e.target.value);
          }}
          placeholder="Enter your email..."
          required
        />
        <input
          type="password"
          name="password"
          value={password}
          onChange={(e) => {
            handlePassword(e.target.value);
          }}
          placeholder="Create a password..."
          required
        />
        <input type="submit" name="submit" id="" />
      </form>
      <button
        onClick={() => {
          handleScreen("login");
        }}
      >
        Alreay have an account?
      </button>
      <p>{message}</p>
    </>
  );
}
