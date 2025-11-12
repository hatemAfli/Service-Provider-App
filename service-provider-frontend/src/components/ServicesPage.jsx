import React from "react";
import { useNavigate } from "react-router-dom";
import homeImg from "../assets/homeservices.jpg";
import vehicleImg from "../assets/vehicleservice.jpg";
import constructionImg from "../assets/constructionservices.png";
import personalImg from "../assets/personalservices.webp";
import technologyImg from "../assets/technologieservices.jpg";
import otherImg from "../assets/otherservices.jpg";

const categories = [
  {
    id: "home-services",
    name: "🔧 Home Services",
    image: homeImg,
  },
  {
    id: "vehicle-services",
    name: "🚗 Vehicle Services",
    image: vehicleImg,
  },
  {
    id: "construction",
    name: "👷 Construction & Renovation",
    image: constructionImg,
  },
  {
    id: "personal",
    name: "🧹 Personal & Domestic Services",
    image: personalImg,
  },
  {
    id: "technology",
    name: "📱 Technology & Media",
    image: technologyImg,
  },
  {
    id: "other",
    name: "🧰 Other Local Services",
    image: otherImg,
  },
];

export default function ServicesPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">
        Choose a Service Category
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => navigate(`/category/${cat.id}`)}
            className="cursor-pointer bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transform transition duration-300"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-center">
              <h2 className="text-lg font-semibold">{cat.name}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
