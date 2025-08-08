import React, { useState } from "react";
import { supabase } from "../lib/supbaseClient";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const navigate = useNavigate();

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    // Step 1: Sign up with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError || !authData.user) {
      setErrorMsg(authError?.message || "Signup failed.");
      setLoading(false);
      return;
    }

    // Step 2: Add to residents table
    const { error: dbError } = await supabase.from("residents").insert({
      id: authData.user.id,
      full_name: fullName,
      address,
      is_verified: false,
    });

    if (dbError) {
      setErrorMsg("Signup succeeded, but DB insert failed.");
      setLoading(false);
      return;
    }

    // Success
    navigate("/dashboard");
  }

  return (
    <div className="max-w-md mx-auto p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">Register</h1>

      <form onSubmit={handleRegister} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Full Name"
          className="p-2 bg-stone-800 rounded"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Address"
          className="p-2 bg-stone-800 rounded"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="p-2 bg-stone-800 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="p-2 bg-stone-800 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {errorMsg && <p className="text-red-400">{errorMsg}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-700 py-2 rounded"
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
