"use client";
import { login } from "@/app/api";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import Chatbot from "../Mychatbot";

function Login() {
  const [state, setState] = useState({
    isEmail: "",
    isPassword: "",
  });

  const { mutate: loginMutate, isPending } = useMutation({
    mutationKey: ["login"],
    mutationFn: login,
    onSuccess: (data) => {
      console.log("Login success:", data);
    },
    onError: () => {
      alert("Login failed. Please try again.");
    },
  });

  const handleLogin = () => {
    // send state to your login API
    loginMutate({
      email: state.isEmail,
      password: state.isPassword,
    });
  };

  return (
    <div>
      <input
        placeholder="Enter email"
        value={state.isEmail}
        onChange={(e) =>
          setState((prev) => ({
            ...prev,
            isEmail: e.target.value,
          }))
        }
      />

      <input
        type="password"
        placeholder="Enter password"
        value={state.isPassword}
        onChange={(e) =>
          setState((prev) => ({
            ...prev,
            isPassword: e.target.value,
          }))
        }
      />

      <button disabled={isPending} onClick={handleLogin}>
        {isPending ? "Logging in..." : "Login"}
      </button>
      <Chatbot />
    </div>
  );
}

export default Login;
