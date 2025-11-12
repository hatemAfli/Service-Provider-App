// frontend/src/components/CategoryList.jsx
import { useEffect, useState } from "react";
import { getCategories } from "../../api/categories.js";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import img from "../../assets/homeservices.jpg";

const CategoriesList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadCategories();
  }, []);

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

  const handleCategoryClick = (slug) => {
    const basePath = getBasePath();
    navigate(`${basePath}/categories/${slug}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white/90 text-lg">Loading categories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold text-white text-center mb-6">
        Explore Our Categories
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => handleCategoryClick(cat.slug)}
            className="group relative w-full overflow-hidden rounded-2xl backdrop-blur-xl bg-white/10 ring-1 ring-white/20 shadow-2xl hover:shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition transform hover:-translate-y-0.5 text-left"
          >
            <div className="relative h-44 sm:h-56">
              <img
                src={`http://localhost:5000/uploads${cat.image}`}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white text-lg font-semibold tracking-wide">
                  {cat.name}
                </h3>
                <p className="text-white/80 text-xs">
                  {cat.services?.length || 0} services available
                </p>
              </div>
            </div>

            <div className="px-4 py-3 flex items-center justify-between">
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
                    d="M12 6v12m6-6H6"
                  />
                </svg>
                Browse services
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
  );
};

export default CategoriesList;
