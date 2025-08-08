import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supbaseClient";

type Resident = {
  id: string;
  full_name: string;
  address: string;
  email?: string;
  is_verified: boolean;
};

export default function AdminPanel() {
  const [pendingResidents, setPendingResidents] = useState<Resident[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function checkAdminAndLoadData() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        navigate("/login");
        return;
      }

      const { data: me, error } = await supabase
        .from("residents")
        .select("is_admin")
        .eq("id", session.user.id)
        .single();

      if (error || !me?.is_admin) {
        navigate("/dashboard");
        return;
      }

      const { data: residents, error: pendingError } = await supabase
        .from("residents")
        .select("id, full_name, address, is_verified")
        .eq("is_verified", false);

      if (!pendingError) {
        setPendingResidents(residents);
      }

      setLoading(false);
    }

    checkAdminAndLoadData();
  }, [navigate]);

  async function approveResident(id: string) {
    const { error } = await supabase
      .from("residents")
      .update({ is_verified: true })
      .eq("id", id);

    if (!error) {
      setPendingResidents((prev) => prev.filter((res) => res.id !== id));
    }
  }

  if (loading) {
    return <div className="text-white p-6">Loading admin panel...</div>;
  }

  return (
    <div className="min-h-screen bg-stone-950 text-white p-6">
      <h1 className="text-3xl font-bold mb-6 text-emerald-400">Admin Panel</h1>

      {pendingResidents.length === 0 ? (
        <p>No pending residents to verify.</p>
      ) : (
        <div className="space-y-4">
          {pendingResidents.map((res) => (
            <div
              key={res.id}
              className="bg-stone-800 p-4 rounded shadow flex items-center justify-between"
            >
              <div>
                <p className="font-semibold">{res.full_name}</p>
                <p className="text-sm text-gray-300">{res.address}</p>
              </div>

              <button
                onClick={() => approveResident(res.id)}
                className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1 rounded text-sm"
              >
                Approve
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
