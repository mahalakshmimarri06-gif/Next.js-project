"use client";
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function PlansPage() {
  const [plans, setPlans] = useState<any[]>([]);

  useEffect(() => {
    async function fetchPlans() {
      const { data, error } = await supabase.from('plans').select('*');
      if (!error) setPlans(data || []);
    }
    fetchPlans();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">Your Saved Plans</h1>
      <div className="grid gap-4">
        {plans.map((plan) => (
          <div key={plan.id} className="border p-4 rounded shadow">
            <h2 className="font-bold">{plan.subject}</h2>
            <p className="text-sm">Exam: {plan.exam_date}</p>
            <p className="mt-2">{plan.plan_content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}