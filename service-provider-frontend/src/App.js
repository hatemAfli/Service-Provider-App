import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Auth/Login.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Register from "./pages/Auth/Register.jsx";
import DashboardLayoutCustomer from "./pages/Dashboard/DashboardLayoutCustomer.jsx";

import DashboardLayoutProvider from "./pages/Dashboard/DashboardLayoutProvider.jsx";
import CategoriesList from "./pages/Categories/CategoriesList.jsx";
import CategoryDetails from "./pages/Categories/CategoryDetails.jsx";
import ListProvidersByService from "./pages/Providers/ListProvidersByService.jsx";
import ProviderDetails from "./pages/Providers/ProviderDetails.jsx";
import MyFavorites from "./pages/Favorite/MyFavorites.js";
import UserProfile from "./pages/Profiles/UserProfile.jsx";
import AddService from "./pages/Services/AddService.jsx";
import "leaflet/dist/leaflet.css";
import ProviderProfile from "./pages/Profiles/ProviderProfile.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Customer Routes */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayoutCustomer />
            </ProtectedRoute>
          }
        >
          <Route
            path="/customer/categories"
            exact
            element={<CategoriesList />}
          />
          <Route
            path="/customer/categories/:slug"
            element={<CategoryDetails />}
          />
          <Route
            path="/customer/services/:serviceId/providers"
            element={<ListProvidersByService />}
          />
          <Route
            path="/customer/providers/:providerId"
            element={<ProviderDetails />}
          />
          <Route path="/customer/favorites" element={<MyFavorites />} />
          <Route path="/customer/profile" element={<UserProfile />} />
        </Route>

        {/* Provider Routes */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayoutProvider />
            </ProtectedRoute>
          }
        >
          <Route path="/provider/categories" element={<CategoriesList />} />
          <Route
            path="/provider/categories/:slug"
            element={<CategoryDetails />}
          />
          <Route
            path="/provider/services/:serviceId/providers"
            element={<ListProvidersByService />}
          />
          <Route
            path="/provider/providers/:providerId"
            element={<ProviderDetails />}
          />
          <Route path="/provider/addService" element={<AddService />} />
          <Route path="/provider/profile" element={<ProviderProfile />} />
          <Route path="/provider/favorites" element={<MyFavorites />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
