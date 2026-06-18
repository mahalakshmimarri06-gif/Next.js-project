"use client"; // Required for handling button clicks in Next.js

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({ subject: '', topics: '', date: '' });

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault(); // Make sure you have this!
  
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });

  const data = await response.json();
  console.log("Full response:", data);
  
  if (data.plan) {
    alert("AI Response: " + data.plan);
  } else {
    alert("Error: " + (data.error || "No response received"));
  }
};
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-5">PrepWise AI Study Planner</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
        <input 
          placeholder="Subject" 
          className="border p-2" 
          onChange={(e) => setFormData({...formData, subject: e.target.value})} 
          required 
        />
        <textarea 
          placeholder="Topics" 
          className="border p-2" 
          onChange={(e) => setFormData({...formData, topics: e.target.value})} 
          required 
        />
        <input 
          type="date" 
          className="border p-2" 
          onChange={(e) => setFormData({...formData, date: e.target.value})} 
          required 
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Generate Study Plan
        </button>
      </form>
    </main>
  );
}
