const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const Car = require('../models/Car');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/car-comparison';

const evs = [
  // Prices ex-showroom (approx) within 10L–30L bracket
  {
    brand: 'Tata', name: 'Punch EV', model: 'Long Range', year: 2024,
    price: 1200000, on_road_price: 1400000, power_hp: 120, fuel_type: 'EV', transmission: 'Automatic',
    seating_capacity: 5, image_url: 'https://stimg.cardekho.com/images/carexteriorimages/930x620/Tata/Punch-EV/11204/1706072438524/front-left-side-47.jpg',
    battery_capacity_kWh: 35, range_km: 421, tyre_size: '195/60 R16', description: 'Compact Indian EV with strong value.'
  },
  {
    brand: 'Citroën', name: 'eC3', model: 'Live/Vibe', year: 2024,
    price: 1150000, on_road_price: 1300000, power_hp: 56, fuel_type: 'EV', transmission: 'Automatic',
    seating_capacity: 5, image_url: 'https://stimg.cardekho.com/images/carexteriorimages/930x620/Citroen/eC3/10410/1675501888262/front-left-side-47.jpg',
    battery_capacity_kWh: 29.2, range_km: 320, tyre_size: '195/65 R15', description: 'City-focused electric hatchback.'
  },
  {
    brand: 'Tata', name: 'Tigor EV', model: 'XZ+', year: 2024,
    price: 1200000, on_road_price: 1350000, power_hp: 74, fuel_type: 'EV', transmission: 'Automatic',
    seating_capacity: 5, image_url: 'https://stimg.cardekho.com/images/carexteriorimages/930x620/Tata/Tigor-EV/10296/1696402649486/front-left-side-47.jpg',
    battery_capacity_kWh: 26, range_km: 315, tyre_size: '175/65 R14', description: 'Electric compact sedan with practical range.'
  },
  {
    brand: 'Mahindra', name: 'XUV400', model: 'Pro', year: 2024,
    price: 1500000, on_road_price: 1750000, power_hp: 150, fuel_type: 'EV', transmission: 'Automatic',
    seating_capacity: 5, image_url: 'https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/XUV400/9365/1663157181144/front-left-side-47.jpg',
    battery_capacity_kWh: 34.5, range_km: 375, tyre_size: '205/65 R16', description: 'Electric SUV with solid performance.'
  },
  {
    brand: 'MG', name: 'ZS EV', model: 'Excite', year: 2024,
    price: 2399000, on_road_price: 2700000, power_hp: 177, fuel_type: 'EV', transmission: 'Automatic',
    seating_capacity: 5, image_url: 'https://stimg.cardekho.com/images/carexteriorimages/930x620/MG/ZS-EV/8744/1645092185665/front-left-side-47.jpg',
    battery_capacity_kWh: 50.3, range_km: 461, tyre_size: '215/55 R17', description: 'Feature-rich electric SUV.'
  },
  {
    brand: 'Hyundai', name: 'Kona Electric', model: 'Premium', year: 2024,
    price: 2399000, on_road_price: 2700000, power_hp: 136, fuel_type: 'EV', transmission: 'Automatic',
    seating_capacity: 5, image_url: 'https://stimg.cardekho.com/images/carexteriorimages/930x620/Hyundai/Kona-Electric/8877/1561382103780/front-left-side-47.jpg',
    battery_capacity_kWh: 39.2, range_km: 452, tyre_size: '215/55 R17', description: 'Compact EV with impressive range.'
  }
];

async function seed() {
  await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB');

  // Remove existing EVs in price band 10L-30L to avoid duplicates
  await Car.deleteMany({ fuel_type: { $in: ['EV', 'ev', 'Ev'] }, price: { $gte: 800000, $lte: 3000000 } });
  await Car.insertMany(evs);
  console.log(`Inserted ${evs.length} EVs.`);
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});


