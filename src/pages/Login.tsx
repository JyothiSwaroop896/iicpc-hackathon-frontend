import { useState } from "react";

import api from "../api/axios";

import { useAuthStore } from "../store/authStore";

export default function Login() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

 const [capsLock, setCapsLock] =
  useState<"ON" | "OFF">("OFF");

  const login = useAuthStore(
    (state) => state.login
  );

  const handleLogin = async () => {
    try {
      const response = await api.post(
        "/auth/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      login(response.data.accessToken);

      alert("Login successful");
    } catch (error) {
      console.error(error);
       alert("Login failed");
    }
  };
 

const checkCapsLock = (
  e: React.KeyboardEvent<HTMLInputElement>
) => {
  setCapsLock(
    e.getModifierState("CapsLock")
      ? "ON"
      : "OFF"
  );
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="bg-slate-800 p-8 rounded-xl w-full max-w-md flex flex-col gap-5 shadow-lg">
        
        <h1 className="text-3xl font-bold text-center">
          Login
        </h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
          onKeyDown={checkCapsLock}
          onKeyUp={checkCapsLock}
        className="p-3 rounded text-black"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }

          onKeyDown={checkCapsLock}
          onKeyUp={checkCapsLock}
        className="p-3 rounded text-black"
      />

          {capsLock && (
            <p className="text-white">
                Caps Lock: {capsLock}
            </p>
          )}

      <button
        onClick={handleLogin}
        className="bg-blue-600 p-3 rounded"
      >
        Login
      </button>
    </div>
    </div>
  );
}