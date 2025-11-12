import mongoose from "mongoose";
import dotenv from "dotenv";
import Category from "./src/models/Category.js";
import ServiceType from "./src/models/ServiceType.js";
import slugify from "slugify";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const categoriesData = [
  {
    name: "Home Services",
    services: [
      { name: "Electrician (كهربائي)" },
      { name: "Plumber (سبّاك)" },
      { name: "Carpenter (نجّار)" },
      { name: "Painter (دهّان)" },
      { name: "Tiler (تبليط)" },
      { name: "Roofer (تغليف الأسطح)" },
      { name: "House cleaning (تنظيف المنازل)" },
      { name: "Appliance repair (تعمير الأجهزة المنزلية)" },
      { name: "Air conditioning repair/install (تركيب/تعمير المكيفات)" },
    ],
  },
  {
    name: "Vehicle Services",
    services: [
      { name: "Mechanic (ميكانيكي)" },
      { name: "Car electrician (كهربائي سيارات)" },
      { name: "Car wash (غسل السيارات)" },
      { name: "Car towing (سحب السيارات)" },
      { name: "Tire repair/change (إصلاح/تغيير العجلات)" },
      { name: "Windscreen repair" },
    ],
  },
  {
    name: "Construction & Renovation",
    services: [
      { name: "Mason (بنّاء)" },
      { name: "Architect or technician for small constructions" },
      { name: "Interior decorator" },
      { name: "Aluminum/PVC window installer (تركيب نوافذ الألمنيوم)" },
      { name: "Blacksmith/welder (حدّاد)" },
    ],
  },
  {
    name: "Personal & Domestic Services",
    services: [
      { name: "Babysitter or nanny (جليسة أطفال)" },
      { name: "Elderly care (مساعدة لكبار السن)" },
      { name: "Cooking services for events (طبّاخات للمناسبات)" },
      { name: "Laundry/ironing pickup (خدمة الغسيل والكي)" },
    ],
  },
  {
    name: "Technology & Media",
    services: [
      { name: "Phone repair (إصلاح الهواتف)" },
      { name: "Computer repair (إصلاح الحواسيب)" },
      { name: "TV/satellite dish installation (تركيب وصيانة الدش)" },
      { name: "Freelance photographers (مصورين للمناسبات)" },
      { name: "Graphic designers / printers (خدمات التصميم والطباعة)" },
    ],
  },
  {
    name: "Other Local Services",
    services: [
      { name: "Tailor (خياط)" },
      { name: "Shoemaker (إسكافي)" },
      { name: "Locksmith (صانع مفاتيح)" },
      { name: "Delivery service (خدمة توصيل)" },
      { name: "Handyman (عامل خدمات عامة)" },
    ],
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    await Category.deleteMany({});
    await ServiceType.deleteMany({});

    for (const catData of categoriesData) {
      const categorySlug = slugify(catData.name, { lower: true }); // "electrical-services"
      const category = new Category({ name: catData.name, slug: categorySlug });
      await category.save();

      for (const servData of catData.services) {
        const ServiceSlug = slugify(servData.name, { lower: true }); // "electrical-services"
        const service = new ServiceType({
          name: servData.name,
          category: category._id,
          slug: ServiceSlug,
        });
        await service.save();
        category.services.push(service._id);
      }

      await category.save();
    }

    console.log("Seed data created successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seed();
