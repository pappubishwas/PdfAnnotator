import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { AuthContext } from "../context/AuthContext";

export default function AuthPage(){
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const url = isRegister ? "/auth/signup" : "/auth/login";
      const { data } = await api.post(url, { email, password });
      login({ token: data.token, user: data.user });
      nav("/dashboard");
    } catch (err) {
      alert(err?.response?.data?.message || "Auth failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-md p-6 bg-white rounded shadow">
        <h1 className="text-2xl font-semibold mb-4">{isRegister ? "Register" : "Login"}</h1>
        <form onSubmit={submit} className="space-y-3">
          <input value={email} onChange={e=>setEmail(e.target.value)} required placeholder="Email" type="email" className="w-full p-2 border rounded"/>
          <input value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Password" type="password" className="w-full p-2 border rounded"/>
          <button className="w-full py-2 bg-blue-600 text-white rounded">{isRegister ? "Register" : "Login"}</button>
        </form>
        <div className="mt-3 text-sm">
          <button onClick={()=>setIsRegister(v=>!v)} className="text-blue-600 underline">
            {isRegister ? "Have an account? Login" : "No account? Register"}
          </button>
        </div>
      </div>
    </div>
  );
}
