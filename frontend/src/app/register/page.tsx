"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Activity } from "lucide-react";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to FastAPI backend
    console.log("Register", fullName, email, password);
    router.push("/citizen/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-md bg-surface p-8 shadow-sm border border-secondary/20">
        <div className="flex flex-col items-center mb-8">
          <Activity className="w-8 h-8 text-accent mb-2" />
          <h1 className="text-2xl font-semibold text-primary">Join the City</h1>
          <p className="text-text-secondary text-sm">Create your civic profile</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Full Name</label>
            <input 
              type="text" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full p-3 bg-background border border-secondary/30 text-text-primary focus:outline-none focus:border-accent"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-background border border-secondary/30 text-text-primary focus:outline-none focus:border-accent"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-background border border-secondary/30 text-text-primary focus:outline-none focus:border-accent"
              required 
            />
          </div>
          <button type="submit" className="w-full bg-primary text-surface py-3 font-medium mt-4 hover:bg-opacity-90 transition-all">
            Register
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-text-secondary">
          Already have an account? <Link href="/login" className="text-accent hover:underline">Login here</Link>
        </div>
      </div>
    </div>
  );
}
