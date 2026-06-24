"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Activity } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to FastAPI backend
    console.log("Login", email, password);
    // Mock routing based on email domain for now
    if (email.includes("officer")) router.push("/officer/dashboard");
    else if (email.includes("admin")) router.push("/admin/dashboard");
    else router.push("/citizen/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-md bg-surface p-8 shadow-sm border border-secondary/20">
        <div className="flex flex-col items-center mb-8">
          <Activity className="w-8 h-8 text-accent mb-2" />
          <h1 className="text-2xl font-semibold text-primary">Access CivicPulse</h1>
          <p className="text-text-secondary text-sm">Enter your credentials to continue</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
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
            Authenticate
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-text-secondary">
          Don&apos;t have an account? <Link href="/register" className="text-accent hover:underline">Register here</Link>
        </div>
      </div>
    </div>
  );
}
