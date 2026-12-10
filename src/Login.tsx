import { useState, SubmitEvent } from "react";
import type { Screen } from "./types";

type LoginProps = {
  handleScreen: (screen: Screen) => void;
};

type LoginResponse = {
  message?: string;
  token?: string;
};

export default function Login({ handleScreen }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleEmail = (e: string) => {
    setEmail(e);
  };

  const handlePassword = (e: string) => {
    setPassword(e);
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data: LoginResponse = await response.json();
      if (response.ok) {
        if (typeof data.token === "string") {
          localStorage.setItem("token", data.token);
          handleScreen("notes");
        } else {
          setMessage("Invalid token received.");
        }
      } else {
        setMessage(data.message || "Login failed. Try again!");
      }
    } catch (error) {
      console.error(error);
      if (error instanceof Error) {
        setMessage(error.message);
      } else {
        setMessage("Something went wrong.");
      }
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
