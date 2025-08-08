import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supbaseClient";
import { LogOut } from "lucide-react"; // Optional icon lib (lucide-react or heroicons)

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function checkSessionAndVerification() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        navigate("/login");
        return;
      }

      const { data: resident, error } = await supabase
        .from("residents")
        .select("is_verified")
        .eq("id", session.user.id)
        .single();

      if (error || !resident?.is_verified) {
        navigate("/unverified");
        return;
      }

      setUserEmail(session.user.email ?? null);
      setLoading(false);
    }

    checkSessionAndVerification();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="text-white p-6">
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-white px-6 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-emerald-400">
          Bryan's Cove HOA Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-stone-800 hover:bg-stone-700 text-white px-4 py-2 rounded flex items-center gap-2 text-sm"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>

      <p className="mb-6 text-gray-300">
        Logged in as <span className="font-semibold">{userEmail}</span>
      </p>

      {/* Grid content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-stone-800 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2 text-emerald-300">
            📣 Latest Announcements
          </h2>
          <p className="text-gray-300">
            Coming soon: HOA board updates will appear here.
          </p>
        </div>

        <div className="bg-stone-800 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2 text-emerald-300">
            📄 Documents
          </h2>
          <p className="text-gray-300">
            You’ll be able to view bylaws, forms, and meeting minutes here.
          </p>
        </div>
      </div>
    </div>
  );
}
