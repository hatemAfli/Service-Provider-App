// frontend/src/components/CategoryDetails.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { fetchCategoryBySlug } from "../../api/categories.js";
import { useAuth } from "../../context/AuthContext";

const CategoryDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategory = async () => {
      try {
        const data = await fetchCategoryBySlug(slug);
        setCategory(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadCategory();
  }, [slug]);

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

  const handleServiceClick = (serviceId) => {
    const basePath = getBasePath();
    navigate(`${basePath}/services/${serviceId}/providers`);
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white/90 text-lg">Loading services...</p>
        </div>
      </div>
    );
  }
  if (!category)
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center">
        <p className="text-white">Category not found</p>
      </div>
    );

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-10 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              {category.name}
            </h2>
            <p className="text-white/80 text-sm">
              {category.services?.length || 0} services available
            </p>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {category.services?.length > 0 ? (
            category.services.map((service) => (
              <button
                key={service._id}
                onClick={() => handleServiceClick(service._id)}
                className="group w-full text-left backdrop-blur-xl bg-white/10 ring-1 ring-white/20 rounded-2xl shadow-2xl hover:shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition overflow-hidden"
              >
                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <span className="h-10 w-10 rounded-xl bg-white text-indigo-700 grid place-items-center shadow">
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
                          d="M12 6v12m6-6H6"
                        />
                      </svg>
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-semibold text-lg mb-1">
                        {service.name}
                      </h3>
                      <p className="text-white/70 text-sm line-clamp-2">
                        {service.description || "No description available"}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-white/80 text-sm">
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
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      Find providers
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
                </div>
              </button>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 ring-1 ring-white/20 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="h-8 w-8 text-white/60"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                No services available
              </h3>
              <p className="text-white/70">
                This category doesn't have any services yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryDetails;
