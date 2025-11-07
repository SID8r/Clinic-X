import {doctors} from "./assets/assets.js";
import doctorModel from "./models/doctorModel.js";

export const seed = async()=>{
    try {
        console.log("🌱 Starting doctor seeding...");
    
        // Optional: Clear existing data
        await doctorModel.deleteMany();
        console.log("🧹 Cleared existing doctors");
    
        // Add required fields that aren't in your doctors array
        const doctorsWithDefaults = doctors.map((doc, index) => {
          const { _id, ...rest } = doc; // Ensure Mongo generates ObjectId
          return {
            ...rest,
            email: rest.email || `doctor${index + 1}@example.com`,
            password: rest.password || "hashedpassword123",
            date: Date.now(),
          };
        });
    
        // Insert doctors
        await doctorModel.insertMany(doctorsWithDefaults);
    
        console.log("✅ Doctors seeded successfully!");
      } catch (error) {
        console.error("❌ Error while seeding doctors:", error.message);
      }
};