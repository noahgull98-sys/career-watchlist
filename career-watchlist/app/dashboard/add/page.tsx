"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase";

export default function AddCompanyPage() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = supabaseBrowser();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // There's only one list for now (no login yet), so just grab it.
    const { data: list, error: listError } = await supabase
      .from("lists")
      .select("id")
      .limit(1)
      .single();

    if (listError || !list) {
      setError("Couldn't find your list. Try refreshing the page.");
      setLoading(false);
      return;
    }

    const { error: insertError } = await supabase.from("companies").insert({
      list_id: list.id,
      career_page_url: url,
      recipe_status: "pending",
    });

    setLoading(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="max-w-lg mx-auto px-6 py-10">
      <h1 className="text-3xl mb-2">Add a company</h1>
      <p className="text-ink/60 mb-8">
        Paste the link to their career page or job listings. We'll take it from there —
        you can fill in or correct anything after.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="url"
          required
          placeholder="https://careers.example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full rounded-md border border-mist bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-moss"
        />
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-moss text-paper py-2 font-medium disabled:opacity-60"
        >
          {loading ? "Adding…" : "Add company"}
        </button>
      </form>
    </main>
  );
}
