import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Product from "../models/Product.js";

dotenv.config();

export const sampleProducts = [
  {
    name: "Studio ANC Wireless Headphones",
    description:
      "Over-ear active noise-cancelling wireless headphones featuring 40-hour battery life, plush memory-foam earcups, and crystal-clear dual-mic voice pickup.",
    price: 189.99,
    category: "Audio",
    image: "/images/product-headphones.jpg",
    stock: 24,
  },
  {
    name: "PulseFit Pro Smartwatch",
    description:
      "AMOLED fitness and health smartwatch with continuous heart-rate tracking, dual-band GPS, 10-day battery endurance, and 5ATM water resistance.",
    price: 229.0,
    category: "Wearables",
    image: "/images/product-smartwatch.jpg",
    stock: 18,
  },
  {
    name: "TactileKey 75% Mechanical Keyboard",
    description:
      "Compact hot-swappable wireless mechanical keyboard with CNC aluminum chassis, lubricated tactile switches, and tri-mode Bluetooth/USB-C connectivity.",
    price: 139.5,
    category: "Electronics",
    image: "/images/product-keyboard.jpg",
    stock: 31,
  },
  {
    name: "AeroBeam USB-C Monitor Light Bar",
    description:
      "Asymmetric desk monitor lamp that illuminates your workspace evenly without screen glare, offering stepless brightness and warm-to-cool color tuning.",
    price: 64.99,
    category: "Home & Living",
    image: "/images/product-lamp.jpg",
    stock: 42,
  },
  {
    name: "NomadTech 16-inch Backpack",
    description:
      "Weather-resistant everyday commuter backpack with padded 16-inch laptop sleeve, hidden passport pocket, and breathable ergonomic back panel.",
    price: 94.0,
    category: "Accessories",
    image: "/images/product-backpack.jpg",
    stock: 15,
  },
  {
    name: "SonicCube Portable Bluetooth Speaker",
    description:
      "IP67 dust- and water-resistant portable speaker delivering balanced 360-degree stereo sound with passive bass radiators and 18-hour playtime.",
    price: 79.99,
    category: "Audio",
    image: "/images/product-speaker.jpg",
    stock: 27,
  },
  {
    name: "PrecisionFlow Ergonomic Mouse",
    description:
      "Sculpted wireless productivity mouse with MagSpeed electromagnetic scroll wheel, 8000 DPI dark-glass sensor, and multi-device switching.",
    price: 89.0,
    category: "Electronics",
    image: "/images/product-mouse.jpg",
    stock: 36,
  },
  {
    name: "NordicBrew Pour-Over Kettle",
    description:
      "Variable-temperature gooseneck electric kettle with precision PID thermal hold, matte stainless finish, and built-in brew timer.",
    price: 112.0,
    category: "Home & Living",
    image: "/images/product-kettle.jpg",
    stock: 12,
  },
  {
    name: "CarbonDock 7-in-1 USB-C Hub",
    description:
      "Compact aluminum hub providing 4K 60Hz HDMI output, 100W Power Delivery pass-through, Gigabit Ethernet, SD/microSD readers, and dual USB-A ports.",
    price: 49.99,
    category: "Accessories",
    image: "/images/product-hub.jpg",
    stock: 50,
  },
  {
    name: "Clarity 4K Webcam Pro",
    description:
      "Auto-framing 4K HDR streaming and conference webcam with Sony STARVIS sensor, dual beamforming microphones, and magnetic privacy shutter.",
    price: 149.0,
    category: "Electronics",
    image: "/images/product-webcam.jpg",
    stock: 9,
  },
];

async function runSeed() {
  try {
    await connectDB(process.env.MONGO_URI);
    await Product.deleteMany({});
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${inserted.length} products into MongoDB.`);
  } catch (error) {
    console.error("Database seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

// Execute only when run directly via `node utils/seed.js`
if (process.argv[1] && process.argv[1].endsWith("seed.js")) {
  runSeed();
}
