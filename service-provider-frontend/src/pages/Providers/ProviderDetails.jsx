import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProviderById } from "../../api/providers";
import img from "../../assets/photo.jpg";
import { addFavoriteProvider } from "../../api/favorites.js";

const ProviderDetails = () => {
  const { providerId } = useParams();
  const navigate = useNavigate();
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const loadProvider = async () => {
      try {
        const data = await fetchProviderById(providerId);
        setProvider(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProvider();
  }, [providerId]);

  // Auto-hide notification after 4 seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
  };

  const handleAddFavorite = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) return;
      setAdding(true);
      await addFavoriteProvider(provider._id, token);
      showNotification("Provider successfully added to favorites!", "success");
    } catch (err) {
      console.error(err);
      showNotification(
        "Failed to add provider to favorites. Please try again.",
        "error"
      );
    } finally {
      setAdding(false);
    }
  };

  // Toast Notification Component
  const ToastNotification = ({ notification }) => {
    if (!notification) return null;

    const { message, type } = notification;

    const bgColor =
      type === "success"
        ? "bg-green-500/20 ring-green-400/30 text-green-300"
        : "bg-red-500/20 ring-red-400/30 text-red-300";

    const icon =
      type === "success" ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5"
        >
          <path
            fillRule="evenodd"
            d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
            clipRule="evenodd"
          />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5"
        >
          <path
            fillRule="evenodd"
            d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
            clipRule="evenodd"
          />
        </svg>
      );

    return (
      <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right-2 duration-300">
        <div
          className={`backdrop-blur-xl ${bgColor} rounded-2xl p-4 shadow-2xl ring-1 max-w-sm`}
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">{icon}</div>
            <div className="flex-1">
              <p className="text-sm font-medium">{message}</p>
            </div>
            <button
              onClick={() => setNotification(null)}
              className="flex-shrink-0 text-current/70 hover:text-current transition-colors"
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
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white/90 text-lg">Loading provider details...</p>
        </div>
      </div>
    );
  }
  if (!provider)
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center">
        <p className="text-white">Provider not found</p>
      </div>
    );

  const phone = provider?.user?.phone;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-10 relative overflow-hidden">
      {/* Toast Notification */}
      <ToastNotification notification={notification} />

      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-white bg-white/10 ring-1 ring-white/20 hover:bg-white/15 transition"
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
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl ring-1 ring-white/20">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left column: avatar + basics */}
            <div className="w-full lg:w-1/3">
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl ring-2 ring-white/30 shadow-xl overflow-hidden bg-white/10 flex items-center justify-center">
                    {provider.imageProfile ? (
                      <img
                        src={`http://localhost:5000${provider.imageProfile}`}
                        alt={provider.user?.name}
                        className="w-full h-full object-cover"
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
                        className="h-16 w-16 sm:h-20 sm:w-20 text-white/50"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Online Status & Rating */}
                  <div className="absolute -bottom-2 -right-2 flex flex-col gap-1">
                    {/* Online Status */}
                    <div className="w-4 h-4 bg-green-500 border-2 border-white rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>

                    {/* Rating Badge */}
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white text-indigo-700 text-xs font-semibold shadow">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3 w-3"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                      {Number(provider.ratingAvg || 0).toFixed(1)}
                    </span>
                  </div>
                </div>
                <h1 className="mt-4 text-2xl font-semibold text-white">
                  {provider.user?.name}
                </h1>
                <p className="text-white/80 text-sm">
                  {provider.city || "Unknown city"}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-3 w-full">
                  <div className="rounded-2xl bg-white/10 ring-1 ring-white/20 p-3 text-center">
                    <div className="text-white text-lg font-semibold">
                      {provider.completedOrders || 0}
                    </div>
                    <div className="text-white/70 text-xs">Jobs</div>
                  </div>
                  <div className="rounded-2xl bg-white/10 ring-1 ring-white/20 p-3 text-center">
                    <div className="text-white text-lg font-semibold">
                      {(provider.ratingAvg || 0).toFixed(1)}
                    </div>
                    <div className="text-white/70 text-xs">Rating</div>
                  </div>
                  <div className="rounded-2xl bg-white/10 ring-1 ring-white/20 p-3 text-center">
                    <div className="text-white text-lg font-semibold">
                      {provider.reviewsCount || 0}
                    </div>
                    <div className="text-white/70 text-xs">Reviews</div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 w-full">
                  <button
                    onClick={handleAddFavorite}
                    disabled={adding}
                    className={`flex-1 inline-flex items-center justify-center gap-2 font-medium py-2.5 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition ${
                      adding
                        ? "bg-white/70 text-rose-500 cursor-not-allowed"
                        : "bg-white text-rose-700"
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                    >
                      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 3 13.096 3 10.5 3 8.015 4.985 6 7.5 6A5.5 5.5 0 0112 8.019 5.5 5.5 0 0116.5 6C19.015 6 21 8.015 21 10.5c0 2.596-1.688 4.86-3.989 7.007a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.666 0l-.003-.001z" />
                    </svg>
                    {adding ? "Adding..." : "Favorite"}
                  </button>
                  <a
                    href={`https://wa.me/${
                      phone || provider.user?.phone || ""
                    }`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-green-400/90 text-white font-medium py-2.5 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                    >
                      <path d="M20.52 3.48A11.94 11.94 0 0012 0C5.37 0 0 5.37 0 12c0 2.11.55 4.08 1.52 5.8L0 24l6.35-1.66A11.93 11.93 0 0012 24c6.63 0 12-5.37 12-12 0-3.19-1.24-6.1-3.48-8.52zM12 22a9.93 9.93 0 01-5.06-1.38l-.36-.21-3.78.99 1.01-3.68-.24-.38A9.95 9.95 0 012 12C2 6.49 6.49 2 12 2s10 4.49 10 10-4.49 10-10 10zm5.49-7.17c-.3-.15-1.77-.87-2.05-.97-.28-.1-.49-.15-.7.15-.2.3-.8.97-.98 1.17-.18.2-.36.22-.66.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.74-1.64-2.03-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.7-1.68-.96-2.3-.25-.6-.5-.52-.7-.53l-.6-.01c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.41.25-.69.25-1.28.17-1.41-.08-.13-.28-.2-.58-.35z" />
                    </svg>
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Right column: details */}
            <div className="w-full lg:w-2/3">
              <div className="space-y-6">
                {/* About */}
                <section className="rounded-2xl bg-white/10 ring-1 ring-white/20 p-5">
                  <h2 className="text-white text-lg font-semibold mb-2">
                    About
                  </h2>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {provider.bio ||
                      "This provider hasn't added a bio yet. Reach out to learn more about their experience and offerings."}
                  </p>
                </section>

                {/* Services */}
                <section className="rounded-2xl bg-white/10 ring-1 ring-white/20 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-white text-lg font-semibold">
                      Services Offered
                    </h2>
                    <span className="text-white/70 text-sm">
                      {provider.services?.length || 0} services
                    </span>
                  </div>
                  {provider.services?.length ? (
                    <div className="flex flex-wrap gap-2">
                      {provider.services.map((s) => (
                        <span
                          key={s._id}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 ring-1 ring-white/20 text-white text-sm"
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
                              d="M12 6v12m6-6H6"
                            />
                          </svg>
                          {s.name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-white/70 text-sm">No services listed.</p>
                  )}
                </section>

                {/* Contact */}
                <section className="rounded-2xl bg-white/10 ring-1 ring-white/20 p-5">
                  <h2 className="text-white text-lg font-semibold mb-3 flex items-center gap-2">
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
                    Contact Information
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={`mailto:${provider.user?.email || ""}`}
                      className="inline-flex items-center gap-3 rounded-xl bg-white/10 ring-1 ring-white/20 px-4 py-3 text-white hover:bg-white/15 transition"
                    >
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
                      {provider.user?.email || "No email provided"}
                    </a>
                    <div className="inline-flex items-center gap-3 rounded-xl bg-white/10 ring-1 ring-white/20 px-4 py-3 text-white">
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
                      {phone || provider.user?.phone || "No phone provided"}
                    </div>
                  </div>
                </section>

                {/* Social Media & Website */}
                {(provider.website ||
                  provider.facebook ||
                  provider.instagram) && (
                  <section className="rounded-2xl bg-white/10 ring-1 ring-white/20 p-5">
                    <h2 className="text-white text-lg font-semibold mb-3 flex items-center gap-2">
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
                          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                        />
                      </svg>
                      Connect & Follow
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {provider.website && (
                        <a
                          href={provider.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-500/20 to-blue-600/20 ring-1 ring-blue-400/30 px-4 py-3 text-white hover:from-blue-500/30 hover:to-blue-600/30 transition-all duration-200 hover:scale-105"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            className="h-5 w-5 text-blue-400"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"
                            />
                          </svg>
                          <span className="truncate">Visit Website</span>
                        </a>
                      )}

                      {provider.facebook && (
                        <a
                          href={provider.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600/20 to-blue-700/20 ring-1 ring-blue-500/30 px-4 py-3 text-white hover:from-blue-600/30 hover:to-blue-700/30 transition-all duration-200 hover:scale-105"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-5 w-5 text-blue-400"
                          >
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                          </svg>
                          <span className="truncate">Facebook</span>
                        </a>
                      )}

                      {provider.instagram && (
                        <a
                          href={provider.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-pink-500/20 to-purple-600/20 ring-1 ring-pink-400/30 px-4 py-3 text-white hover:from-pink-500/30 hover:to-purple-600/30 transition-all duration-200 hover:scale-105"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            className="h-5 w-5 text-pink-400"
                          >
                            <rect
                              x="2"
                              y="2"
                              width="20"
                              height="20"
                              rx="5"
                              ry="5"
                              strokeWidth="1.5"
                            />
                            <path
                              d="m16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                              strokeWidth="1.5"
                            />
                            <line
                              x1="17.5"
                              y1="6.5"
                              x2="17.51"
                              y2="6.5"
                              strokeWidth="1.5"
                            />
                          </svg>
                          <span className="truncate">Instagram</span>
                        </a>
                      )}
                    </div>
                  </section>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDetails;
