import { useState } from "react";

export default function Login({ handleScreen }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleEmail = (e) => {
    setEmail(e);
  };

  const handlePassword = (e) => {
    setPassword(e);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem("token", data.token);
        handleScreen("notes");
      } else {
        setMessage(data.message || "Login failed. Try again!");
      }
    } catch (error) {
      console.error(error);
      setMessage(error.message || "Something went wrong.");
    }
  };

  return (
    <>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            handleEmail(e.target.value);
          }}
          placeholder="Enter email..."
        />
        <input
          type="password"
          value={password}
          onChange={(e) => {
            handlePassword(e.target.value);
          }}
          placeholder="Enter password..."
        />
        <input type="submit" />
      </form>
      <button
        onClick={() => {
          handleScreen("register");
        }}
      >
        Create an account?
      </button>
      <p>{message}</p>
    </>
  );
}
