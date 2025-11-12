const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// Services & Locations List
const services = ["AC Repair", "Electrician", "Fan Repair", "Cooler Repair", "Plumber", "Carpenter"];
const locations = ["New Delhi", "Mumbai", "Bangalore", "Hyderabad", "Kolkata", "Chennai", "Pune", "Ahmedabad", "Jaipur", "Lucknow"];

// Function to generate random names & emails (No Duplicate Emails)
const generateUniqueProviders = (count) => {
  const providers = new Set();
  while (providers.size < count) {
    const names = ["John", "Jane", "Alice", "Bob", "Charlie", "David", "Emma", "Olivia", "Sophia", "Liam"];
    const surnames = ["Doe", "Smith", "Johnson", "Brown", "Taylor", "Anderson", "Thomas", "Walker", "Hall", "Allen"];
    
    const firstName = names[Math.floor(Math.random() * names.length)];
    const lastName = surnames[Math.floor(Math.random() * surnames.length)];
    const email = `${firstName.toLowerCase()}${lastName.toLowerCase()}${Math.floor(Math.random() * 1000)}@example.com`;

    const provider = JSON.stringify({
      name: `${firstName} ${lastName}`,
      email,
      password: "password123",
      role: "provider",
      serviceCategory: services[Math.floor(Math.random() * services.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
    });

    providers.add(provider);
  }
  return Array.from(providers).map(JSON.parse);
};

// Insert data in batches (Avoid Duplication)
const seedDatabase = async () => {
  try {
    await User.deleteMany({});
    console.log("🗑 Existing data deleted.");

    const totalProviders = 100;
    const batchSize = 20; // Insert 20 at a time
    const providers = generateUniqueProviders(totalProviders);

    for (let i = 0; i < providers.length; i += batchSize) {
      const batch = providers.slice(i, i + batchSize);
      await User.insertMany(batch);
      console.log(`✅ Inserted ${batch.length} providers`);
    }

    console.log("🎉 Database seeded successfully!");
  } catch (err) {
    console.error("❌ Error seeding database:", err);
  } finally {
    mongoose.connection.close();
    console.log("🔌 Database connection closed.");
  }
};

seedDatabase();
