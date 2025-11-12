// frontend/src/components/ListProvidersByService.jsx
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { fetchProvidersByService } from "../../api/providers.js";
import { useAuth } from "../../context/AuthContext";
import { addFavoriteProvider } from "../../api/favorites.js";

const ListProvidersByService = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { serviceId } = useParams();
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("");
  const [minRating, setMinRating] = useState("0");
  const [sortBy, setSortBy] = useState("ratingDesc");
  const [addingIds, setAddingIds] = useState(new Set());

  useEffect(() => {
    const loadProviders = async () => {
      try {
        const data = await fetchProvidersByService(serviceId);
        setProviders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProviders();
  }, [serviceId]);

  // Determine the base path based on user role or current location
  const getBasePath = () => {
    // Check if we're in a provider route
    if (location.pathname.startsWith("/provider")) {
      return "/provider";
    }
    // Check if we're in a customer route
    if (location.pathname.startsWith("/customer")) {
      return "/customer";
    }
    // Fallback to user role
    return user?.role === "provider" ? "/provider" : "/customer";
  };

  const handleProviderClick = (providerId) => {
    const basePath = getBasePath();
    navigate(`${basePath}/providers/${providerId}`);
  };

  const handleAddFavorite = async (e, providerId) => {
    e.stopPropagation();
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) return;
      const next = new Set(addingIds);
      next.add(providerId);
      setAddingIds(next);
      await addFavoriteProvider(providerId, token);
    } catch (err) {
      console.error("Failed to add favorite:", err);
    } finally {
      setAddingIds((prev) => {
        const copy = new Set(prev);
        copy.delete(providerId);
        return copy;
      });
    }
  };

  const cities = useMemo(() => {
    const set = new Set();
    providers.forEach((p) => {
      if (p.city) set.add(p.city);
    });
    return Array.from(set);
  }, [providers]);

  const visibleProviders = useMemo(() => {
    let list = [...providers];
    if (city) {
      list = list.filter(
        (p) => (p.city || "").toLowerCase() === city.toLowerCase()
      );
    }
    const min = parseFloat(minRating || "0");
    if (!Number.isNaN(min) && min > 0) {
      list = list.filter((p) => (Number(p.ratingAvg) || 0) >= min);
    }
    switch (sortBy) {
      case "ratingAsc":
        list.sort(
          (a, b) => (Number(a.ratingAvg) || 0) - (Number(b.ratingAvg) || 0)
        );
        break;
      case "nameAsc":
        list.sort((a, b) =>
          (a.user?.name || "").localeCompare(b.user?.name || "")
        );
        break;
      case "nameDesc":
        list.sort((a, b) =>
          (b.user?.name || "").localeCompare(a.user?.name || "")
        );
        break;
      case "cityAsc":
        list.sort((a, b) => (a.city || "").localeCompare(b.city || ""));
        break;
      case "ratingDesc":
      default:
        list.sort(
          (a, b) => (Number(b.ratingAvg) || 0) - (Number(a.ratingAvg) || 0)
        );
        break;
    }
    return list;
  }, [providers, city, minRating, sortBy]);

  if (loading)
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white/90 text-lg">Loading providers...</p>
        </div>
      </div>
    );

  if (providers.length === 0)
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-white/90">No providers found for this service.</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white bg-white/10 ring-1 ring-white/20 hover:bg-white/15 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Go back
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-10 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Service Providers
            </h1>
            <p className="text-white/80 text-sm">
              {visibleProviders.length} of {providers.length} providers
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="appearance-none bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all pr-10"
              >
                <option value="">All cities</option>
                {cities.map((c) => (
                  <option key={c} value={c} className="bg-gray-800 text-white">
                    {c}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-6 right-3 flex items-center text-white/70">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="h-4 w-4"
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

            <div className="relative">
              <select
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
                className="appearance-none bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all pr-10"
              >
                <option value="0">Any rating</option>
                <option value="4.5" className="bg-gray-800 text-white">
                  4.5+ stars
                </option>
                <option value="4.0" className="bg-gray-800 text-white">
                  4.0+ stars
                </option>
                <option value="3.5" className="bg-gray-800 text-white">
                  3.5+ stars
                </option>
                <option value="3.0" className="bg-gray-800 text-white">
                  3.0+ stars
                </option>
              </select>
              <div className="pointer-events-none absolute inset-y-6 right-3 flex items-center text-white/70">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="h-4 w-4"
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

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all pr-10"
              >
                <option value="ratingDesc" className="bg-gray-800 text-white">
                  Best rated
                </option>
                <option value="ratingAsc" className="bg-gray-800 text-white">
                  Lowest rated
                </option>
                <option value="nameAsc" className="bg-gray-800 text-white">
                  Name A-Z
                </option>
                <option value="nameDesc" className="bg-gray-800 text-white">
                  Name Z-A
                </option>
                <option value="cityAsc" className="bg-gray-800 text-white">
                  By city
                </option>
              </select>
              <div className="pointer-events-none absolute inset-y-6 right-3 flex items-center text-white/70">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="h-4 w-4"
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
            <button
              onClick={() => navigate(-1)}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl text-white bg-white/10 ring-1 ring-white/20 hover:bg-white/15 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProviders.map((provider) => (
            <button
              key={provider._id}
              onClick={() => handleProviderClick(provider._id)}
              className="group text-left w-full rounded-2xl backdrop-blur-xl bg-white/10 ring-1 ring-white/20 shadow-2xl hover:shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition overflow-hidden p-5"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  {/* <img
                    src={img}
                    alt={provider.user?.name || "Provider"}
                    className="h-16 w-16 rounded-full object-cover ring-2 ring-white/30 shadow"
                  /> */}
                  {provider.imageProfile ? (
                    <img
                      src={`http://localhost:5000${provider.imageProfile}`}
                      alt="Profile"
                      className="h-16 w-16 rounded-full object-cover ring-2 ring-white/30 shadow"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                  ) : null}

                  {/* Default Avatar */}
                  <div
                    className={`w-full h-full flex items-center justify-center ${
                      provider.imageProfile ? "hidden" : "flex"
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="h-16 w-16 text-white/50"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>

                  <span className="absolute -bottom-1 -right-1 h-5 px-1.5 rounded-full bg-white text-indigo-700 text-xs font-semibold shadow grid place-items-center">
                    {provider.ratingAvg?.toFixed(1) || "0.0"}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="text-white font-semibold truncate">
                    {provider.user?.name}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {provider.city || "Unknown city"}
                  </p>
                </div>
                <div className="ml-auto">
                  <button
                    onClick={(e) => handleAddFavorite(e, provider._id)}
                    disabled={addingIds.has(provider._id)}
                    className={`inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 ring-1 ${
                      addingIds.has(provider._id)
                        ? "bg-rose-500/30 text-rose-200 ring-rose-400/30 cursor-not-allowed"
                        : "bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 ring-rose-400/30"
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    {addingIds.has(provider._id) ? "Adding..." : "Favorite"}
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-white/80 text-sm">
                  View profile
                </span>
                <span className="h-8 w-8 rounded-full bg-white/10 ring-1 ring-white/20 grid place-items-center text-white group-hover:bg-white/20 transition">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="h-4 w-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListProvidersByService;
