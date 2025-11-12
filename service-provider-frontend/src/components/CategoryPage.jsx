import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const servicesByCategory = {
  "home-services": [
    "Electrician (كهربائي)",
    "Plumber (سبّاك)",
    "Carpenter (نجّار)",
    "Painter (دهّان)",
    "Tiler (تبليط)",
    "Roofer (تغليف الأسطح)",
    "House cleaning (تنظيف المنازل)",
    "Appliance repair (تعمير الأجهزة المنزلية)",
    "Air conditioning repair/install (تركيب/تعمير المكيفات)",
  ],
  "vehicle-services": [
    "Mechanic (ميكانيكي)",
    "Car electrician (كهربائي سيارات)",
    "Car wash (غسل السيارات)",
    "Car towing (سحب السيارات)",
    "Tire repair/change (إصلاح/تغيير العجلات)",
    "Windscreen repair",
  ],
  construction: [
    "Mason (بنّاء)",
    "Architect or technician for small constructions",
    "Interior decorator",
    "Aluminum/PVC window installer (تركيب نوافذ الألمنيوم)",
    "Blacksmith/welder (حدّاد)",
  ],
  personal: [
    "Babysitter or nanny (جليسة أطفال)",
    "Elderly care (مساعدة لكبار السن)",
    "Cooking services for events (طبّاخات للمناسبات)",
    "Laundry/ironing pickup (خدمة الغسيل والكي)",
  ],
  technology: [
    "Phone repair (إصلاح الهواتف)",
    "Computer repair (إصلاح الحواسيب)",
    "TV/satellite dish installation (تركيب وصيانة الدش)",
    "Freelance photographers (مصورين للمناسبات)",
    "Graphic designers / printers (خدمات التصميم والطباعة)",
  ],
  other: [
    "Tailor (خياط)",
    "Shoemaker (إسكافي)",
    "Locksmith (صانع مفاتيح)",
    "Delivery service (خدمة توصيل)",
    "Handyman (عامل خدمات عامة)",
  ],
};

export default function CategoryPage() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const services = servicesByCategory[categoryId] || [];

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-2xl font-bold text-center mb-8">
        {categoryId.replace("-", " ").toUpperCase()}
      </h1>
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            onClick={() => navigate(`/service/${service}`)}
            className="cursor-pointer bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl hover:bg-blue-50 transition"
          >
            <p className="font-medium">{service}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
