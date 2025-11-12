import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "customer",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axiosInstance.post("/auth/register", form);
      navigate("/"); // Redirect to login
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="hidden lg:flex items-center justify-center">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-10 shadow-2xl ring-1 ring-white/20 w-full h-full flex items-center justify-center">
            <div className="text-white text-center space-y-4">
              <div className="mx-auto h-16 w-16 rounded-2xl bg-white/20 flex items-center justify-center ring-1 ring-white/30">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="h-8 w-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M12 6v12m6-6H6"
                  />
                </svg>
              </div>
              <h1 className="text-3xl font-bold leading-tight">
                Create your account
              </h1>
              <p className="text-white/80 max-w-sm mx-auto">
                Join thousands of users finding trusted service providers
                nearby.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl ring-1 ring-white/20">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-white text-indigo-600 flex items-center justify-center shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="h-6 w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M12 6v12m6-6H6"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-white">
                Sign up for free
              </h2>
            </div>

            <p className="text-white/80 text-sm text-center mb-6">
              It only takes a minute.
            </p>

            {error && (
              <div className="bg-red-500/15 text-red-100 border border-red-400/30 px-3 py-2 rounded-lg mb-4 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/90 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-white/60">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M12 14c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5z"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/10 text-white placeholder-white/60 border border-white/20 rounded-xl pl-10 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-1">
                  Email
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-white/60">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M3 8l9 6 9-6M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"
                      />
                    </svg>
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/10 text-white placeholder-white/60 border border-white/20 rounded-xl pl-10 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-1">
                  Phone
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-white/60">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M2 3h20v14H2z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M6 21h12M9 17h6"
                      />
                    </svg>
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Your phone number"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/10 text-white placeholder-white/60 border border-white/20 rounded-xl pl-10 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-1">
                  Password
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-white/60">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/10 text-white placeholder-white/60 border border-white/20 rounded-xl pl-10 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-white/70 hover:text-white"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        className="h-5 w-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M3 3l18 18M10.584 10.587A3 3 0 0 0 12 15a3 3 0 0 0 3-3c0-.4-.08-.778-.226-1.123M9.88 4.242A9.956 9.956 0 0 1 12 4c4.477 0 8.268 2.943 9.542 7a10.38 10.38 0 0 1-4.132 5.225M6.228 6.232C4.31 7.39 2.93 9.068 2.458 12c1.274 4.057 5.065 7 9.542 7 1.13 0 2.22-.185 3.238-.526"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        className="h-5 w-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-1">
                  Role
                </label>
                <div className="relative">
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="appearance-none w-full bg-white/10 text-white border border-white/20 rounded-xl px-3 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40"
                  >
                    <option
                      value="customer"
                      className="bg-indigo-700 text-white"
                    >
                      Customer
                    </option>
                    <option
                      value="provider"
                      className="bg-indigo-700 text-white"
                    >
                      Provider
                    </option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white/70">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-indigo-700 font-medium py-2.5 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create account"}
              </button>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/20" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white/0 px-2 text-white/70">or</span>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 w-full bg-white/10 border border-white/20 text-white py-2 rounded-xl hover:bg-white/15 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 48 48"
                    className="h-5 w-5"
                  >
                    <path
                      fill="#FFC107"
                      d="M43.611 20.083H42V20H24v8h11.303C33.731 31.658 29.273 35 24 35c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.869 5.1 29.706 3 24 3 12.955 3 4 11.955 4 23s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
                    />
                    <path
                      fill="#FF3D00"
                      d="M6.306 14.691l6.571 4.819C14.221 16.108 18.713 13 24 13c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.869 5.1 29.706 3 24 3 16.318 3 9.656 7.337 6.306 14.691z"
                    />
                    <path
                      fill="#4CAF50"
                      d="M24 43c5.192 0 9.86-1.977 13.409-5.197l-6.192-5.238C29.221 34.892 26.777 36 24 36c-5.248 0-9.688-3.317-11.289-7.946l-6.49 5.006C9.571 39.556 16.227 43 24 43z"
                    />
                    <path
                      fill="#1976D2"
                      d="M43.611 20.083H42V20H24v8h11.303c-1.081 3.103-3.52 5.534-6.585 6.563.001-.001.002-.001.003-.002l6.192 5.238C33.695 40.114 40 36 40 23c0-1.341-.138-2.65-.389-3.917z"
                    />
                  </svg>
                  Sign up with Google
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 w-full bg-white/10 border border-white/20 text-white py-2 rounded-xl hover:bg-white/15 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                  >
                    <path d="M12 2.04c-5.51 0-9.96 4.45-9.96 9.96 0 4.41 2.86 8.15 6.84 9.48.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.6-3.37-1.19-3.37-1.19-.46-1.17-1.12-1.48-1.12-1.48-.92-.62.07-.61.07-.61 1.01.07 1.54 1.04 1.54 1.04.9 1.54 2.36 1.1 2.93.84.09-.65.35-1.1.63-1.35-2.22-.25-4.56-1.11-4.56-4.96 0-1.1.39-2 .1-2.71 0 0 .84-.27 2.75 1.03.8-.22 1.66-.33 2.51-.33s1.71.11 2.51.33c1.91-1.3 2.75-1.03 2.75-1.03.29.71.1 1.61.1 2.71 0 3.86-2.34 4.71-4.57 4.96.36.31.68.92.68 1.86 0 1.35-.01 2.44-.01 2.77 0 .27.18.58.69.48 3.97-1.33 6.83-5.07 6.83-9.48 0-5.51-4.45-9.96-9.96-9.96z" />
                  </svg>
                  Sign up with GitHub
                </button>
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-white/80">
              Already have an account?{" "}
              <a
                href="/"
                className="text-white font-semibold underline underline-offset-4"
              >
                Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
