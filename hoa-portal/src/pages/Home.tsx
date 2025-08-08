import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat text-white"
      style={{ backgroundImage: "url('/pool.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Centered Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="bg-black/60 backdrop-blur-md rounded-xl p-8 w-full max-w-2xl text-center shadow-xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-emerald-400">
            Welcome to Bryan's Cove HOA Portal
          </h1>

          <p className="text-gray-200 mb-6">
            This is your online hub for all things HOA — meeting notes,
            documents, announcements, and more. Log in to access resident-only
            content or register to get started.
          </p>

          <div className="flex justify-center gap-4 mb-6">
            <Link
              to="/login"
              className="bg-emerald-600 hover:bg-emerald-700 px-6 py-2 rounded"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-stone-700 hover:bg-stone-800 px-6 py-2 rounded"
            >
              Register
            </Link>
          </div>

          <p className="text-sm text-gray-400">
            Questions? Email us at{" "}
            <a
              href="mailto:board@bryanscovehoa.org"
              className="underline text-emerald-300"
            >
              board@bryanscovehoa.org
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
