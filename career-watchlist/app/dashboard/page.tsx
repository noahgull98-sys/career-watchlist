"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase";

type Company = {
  id: string;
  name: string | null;
  career_page_url: string;
  industry: string | null;
  recipe_status: string;
  last_checked_at: string | null;
};

export default function DashboardPage() {
  const [companies, setCompanies] = useState<Company[] | null>(null);
  const supabase = supabaseBrowser();

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("companies")
        .select("id, name, career_page_url, industry, recipe_status, last_checked_at")
        .eq("status", "active")
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
        setCompanies([]);
        return;
      }
      setCompanies(data ?? []);
    }
    load();
  }, []);

  return (
    <main className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-3xl mb-8">Watchlist</h1>

      <Link
        href="/dashboard/add"
        className="inline-block mb-8 rounded-md bg-moss text-paper px-4 py-2 font-medium"
      >
        + Add a company
      </Link>

      {companies === null && <p className="text-ink/50">Loading…</p>}

      {companies?.length === 0 && (
        <div className="rounded-md border border-mist p-6 text-center text-ink/60">
          No companies yet. Add one to start watching for new openings.
        </div>
      )}

      <ul className="space-y-3">
        {companies?.map((c) => (
          <li
            key={c.id}
            className="flex items-center justify-between rounded-md border border-mist bg-white p-4"
          >
            <div>
              <p className="font-medium">{c.name || c.career_page_url}</p>
              <p className="text-sm text-ink/50">
                {c.industry || "Uncategorized"} ·{" "}
                {c.recipe_status === "pending" && "Setting up…"}
                {c.recipe_status === "ok" && "Monitoring"}
                {c.recipe_status === "needs_repair" && "Needs a check — may have missed updates"}
                {c.recipe_status === "manual_only" && "Manual check only"}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
