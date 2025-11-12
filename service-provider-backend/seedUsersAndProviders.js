import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import User from "./src/models/User.js";
import Provider from "./src/models/Provider.js";
import ServiceType from "./src/models/ServiceType.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

// Some Arabic first names + surnames for variety
const arabicNames = [
  "Mohamed Afli",
  "Ali Soudi",
  "Yassine Soudi",
  "Amir Rayechi",
  "Mouheb Boubaker",
  "Karim Afli",
  "Hatem Afli",
  "Lotfi Afli",
  "Nidhal Saadi",
  "Anis Sbahi",
  "Omar Sbahi",
  "Walid salhi",
  "Khaled Boubaker",
  "Hamza arfaoui",
  "Firas Afli",
  "Saif Sbahi",
  "Sami Sbahi",
  "Mahdi Ben Amor",
  "Bilel kammoun",
  "Tarek Kammoun",
  "Aymen msehli",
  "Houssem arfaoui",
  "Nizar cheeri",
  "Rami kassar",
  "Chaker nissa",
  "Hichem friji",
  "Marwen sbeni",
  "Kais saied",
  "Riadh mehrez",
  "Saber rbei",
  "Oussama ben laden",
  "Imed abbasi",
  "Mongi ben hachem",
  "Zied bouchekri",
  "Slim trabelsi",
  "Iheb dawed",
  "Ayoub aouini",
  "Issam ajbouni",
  "Ghassen Boubaker",
  "Majdi ben wajdi",
  "Jamel jammeli",
  "Ridha afli",
  "Lotfi ben achour",
  "Abdelkarim",
  "Mondher ben achour",
  "Foued ben achour",
  "Hakim ben achour",
  "Basel kammoun",
  "Adel hlel",
  "Jalel sudi",
  "Mohamed Afli",
  "Ali Soudi",
  "Yassine Soudi",
  "Amir Rayechi",
  "Mouheb Boubaker",
  "Karim Afli",
  "Hatem Afli",
  "Lotfi Afli",
  "Nidhal Saadi",
  "Anis Sbahi",
  "Omar Sbahi",
  "Walid salhi",
  "Khaled Boubaker",
  "Hamza arfaoui",
  "Firas Afli",
  "Saif Sbahi",
  "Sami Sbahi",
  "Mahdi Ben Amor",
  "Bilel kammoun",
  "Tarek Kammoun",
  "Aymen msehli",
  "Houssem arfaoui",
  "Nizar cheeri",
  "Rami kassar",
  "Chaker nissa",
  "Hichem friji",
  "Marwen sbeni",
  "Kais saied",
  "Riadh mehrez",
  "Saber rbei",
  "Oussama ben laden",
  "Imed abbasi",
  "Mongi ben hachem",
  "Zied bouchekri",
  "Slim trabelsi",
  "Iheb dawed",
  "Ayoub aouini",
  "Issam ajbouni",
  "Ghassen Boubaker",
  "Majdi ben wajdi",
  "Jamel jammeli",
  "Ridha afli",
  "Lotfi ben achour",
  "Abdelkarim",
  "Mondher ben achour",
  "Foued ben achour",
  "Hakim ben achour",
  "Basel kammoun",
  "Adel hlel",
  "Jalel sudi",
  "Mohamed Afli",
  "Ali Soudi",
  "Yassine Soudi",
  "Amir Rayechi",
  "Mouheb Boubaker",
  "Karim Afli",
  "Hatem Afli",
  "Lotfi Afli",
  "Nidhal Saadi",
  "Anis Sbahi",
  "Omar Sbahi",
  "Walid salhi",
  "Khaled Boubaker",
  "Hamza arfaoui",
  "Firas Afli",
  "Saif Sbahi",
  "Sami Sbahi",
  "Mahdi Ben Amor",
  "Bilel kammoun",
  "Tarek Kammoun",
  "Aymen msehli",
  "Houssem arfaoui",
  "Nizar cheeri",
  "Rami kassar",
  "Chaker nissa",
  "Hichem friji",
  "Marwen sbeni",
  "Kais saied",
  "Riadh mehrez",
  "Saber rbei",
  "Oussama ben laden",
  "Imed abbasi",
  "Mongi ben hachem",
  "Zied bouchekri",
  "Slim trabelsi",
  "Iheb dawed",
  "Ayoub aouini",
  "Issam ajbouni",
  "Ghassen Boubaker",
  "Majdi ben wajdi",
  "Jamel jammeli",
  "Ridha afli",
  "Lotfi ben achour",
  "Abdelkarim",
  "Mondher ben achour",
  "Foued ben achour",
  "Hakim ben achour",
  "Basel kammoun",
  "Adel hlel",
  "Jalel sudi",
  "Mohamed Afli",
  "Ali Soudi",
  "Yassine Soudi",
  "Amir Rayechi",
  "Mouheb Boubaker",
  "Karim Afli",
  "Hatem Afli",
  "Lotfi Afli",
  "Nidhal Saadi",
  "Anis Sbahi",
  "Omar Sbahi",
  "Walid salhi",
  "Khaled Boubaker",
  "Hamza arfaoui",
  "Firas Afli",
  "Saif Sbahi",
  "Sami Sbahi",
  "Mahdi Ben Amor",
  "Bilel kammoun",
  "Tarek Kammoun",
  "Aymen msehli",
  "Houssem arfaoui",
  "Nizar cheeri",
  "Rami kassar",
  "Chaker nissa",
  "Hichem friji",
  "Marwen sbeni",
  "Kais saied",
  "Riadh mehrez",
  "Saber rbei",
  "Oussama ben laden",
  "Imed abbasi",
  "Mongi ben hachem",
  "Zied bouchekri",
  "Slim trabelsi",
  "Iheb dawed",
  "Ayoub aouini",
  "Issam ajbouni",
  "Ghassen Boubaker",
  "Majdi ben wajdi",
  "Jamel jammeli",
  "Ridha afli",
  "Lotfi ben achour",
  "Abdelkarim",
  "Mondher ben achour",
  "Foued ben achour",
  "Hakim ben achour",
  "Basel kammoun",
  "Adel hlel",
  "Jalel sudi",
];

function generateEmail(name, index) {
  return `${name.toLowerCase().replace(/\s+/g, ".")}${index}@gmail.com`;
}

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    await User.deleteMany({});
    await Provider.deleteMany({});

    const passwordHash = await bcrypt.hash("password123", 10);

    const users = [];

    // Generate 50 users, half providers
    for (let i = 0; i < 200; i++) {
      const name = arabicNames[i];
      const email = generateEmail(arabicNames[i], i);
      const role = i < 100 ? "provider" : "customer";

      const user = new User({
        name,
        email,
        passwordHash,
        phone: "21" + (100000 + i), // pseudo-random phone numbers
        role,
      });

      await user.save();
      users.push(user);
    }

    console.log("👤 Users created:", users.length);

    // Fetch all services to assign to providers (ensure at least two per provider)
    const allServices = await ServiceType.find();
    if (allServices.length < 2) {
      console.log(
        "⚠️ Not enough services found. Seed categories/services first."
      );
      process.exit(1);
    }

    const providerUsers = users.filter((u) => u.role === "provider");

    // Create providers linked with random services (2–4 per provider)
    // List of major Tunisian cities
    const tunisianCities = [
      "Tunis",
      "Sfax",
      "Sousse",
      "Kairouan",
      "Bizerte",
      "Gabès",
      "Ariana",
      "Gafsa",
      "Monastir",
      "Ben Arous",
      "Kasserine",
      "Médenine",
      "Nabeul",
      "Tataouine",
      "Béja",
      "Jendouba",
      "Mahdia",
      "Siliana",
      "Kébili",
      "Zaghouan",
      "Manouba",
      "Tozeur",
      "Sidi Bouzid",
      "Le Kef",
    ];

    for (let i = 0; i < providerUsers.length; i++) {
      // pick between 2 and 4 random unique services from allServices
      const minServices = 2;
      const maxServices = Math.min(4, allServices.length);
      const count = Math.max(
        minServices,
        Math.floor(Math.random() * (maxServices - minServices + 1)) +
          minServices
      );
      const picked = new Set();
      while (picked.size < count) {
        const idx = Math.floor(Math.random() * allServices.length);
        picked.add(allServices[idx]._id);
      }

      // Pick a random city from the list
      const randomCity =
        tunisianCities[Math.floor(Math.random() * tunisianCities.length)];

      const provider = new Provider({
        user: providerUsers[i]._id,
        city: randomCity,
        services: Array.from(picked),
        ratingAvg: Number((Math.random() * 2 + 3).toFixed(1)),
        bio: `I'm ${providerUsers[i].name} offering professional services tailored to your needs.`,
        website: `http://provider${i + 1}.com`,
        facebook: `http://facebook.com/provider${i + 1}`,
        instagram: `http://instagram.com/provider${i + 1}`,
      });

      await provider.save();
    }

    console.log("🛠️ Providers created:", providerUsers.length);

    console.log("🎉 Seeding completed successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error during seeding:", error);
    process.exit(1);
  }
}

seed();
