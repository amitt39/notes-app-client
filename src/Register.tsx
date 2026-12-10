import { useState, SubmitEvent } from "react";
import type { Screen } from "./types";

type RegisterProps = {
  handleScreen: (screen: Screen) => void;
};

type RegisterResponse = {
  message?: string;
  error?: string;
};

export default function Register({ handleScreen }: RegisterProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleEmail = (value: string) => {
    setEmail(value);
  };

  const handlePassword = (value: string) => {
    setPassword(value);
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data: RegisterResponse = await response.json();
      if (response.ok) {
        setMessage(data.message || "Registration Successful");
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
