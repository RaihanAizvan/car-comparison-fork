const mongoose = require('mongoose');

// Car Schema
const carSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    brand: {
        type: String,
        required: true,
        trim: true
    },
    model: {
        type: String,
        required: true,
        trim: true
    },
    year: {
        type: Number,
        required: true,
        min: 1900,
        max: new Date().getFullYear() + 1
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    on_road_price: {
        type: Number,
        required: true,
        min: 0
    },
    power_hp: {
        type: Number,
        required: true,
        min: 0
    },
    fuel_type: {
        type: String,
        required: true,
        // Allow common casings and additional fuels used in India
        enum: ['petrol', 'diesel', 'EV', 'hybrid', 'Petrol', 'Diesel', 'Hybrid', 'CNG']
    },
    transmission: {
        type: String,
        required: true,
        enum: ['manual', 'automatic', 'CVT', 'DCT', 'Manual', 'Automatic']
    },
    mileage_kmpl: {
        type: Number,
        min: 0
    },
    engine_cc: {
        type: Number,
        min: 0
    },
    seating_capacity: {
        type: Number,
        min: 2,
        max: 10
    },
    image_url: {
        type: String,
        trim: true
    },
    // EV specific optional fields
    battery_capacity_kWh: {
        type: Number,
        min: 0
    },
    range_km: {
        type: Number,
        min: 0
    },
    // Tyre size like "215/60 R16"
    tyre_size: {
        type: String,
        trim: true
    },
    description: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

// Index for better search performance
carSchema.index({ brand: 1, fuel_type: 1, price: 1 });

// Static method to create car
carSchema.statics.createCar = function(carData) {
    return this.create(carData);
};

// Static method to find by ID
carSchema.statics.findById = function(id) {
    return this.findById(id);
};

// Static method to get all cars
carSchema.statics.getAllCars = function() {
    return this.find({}).sort({ createdAt: -1 });
};

// Static method to filter cars by brand
carSchema.statics.filterByBrand = function(brand) {
    return this.find({ brand: { $regex: brand, $options: 'i' } }).sort({ createdAt: -1 });
};

// Static method to filter cars by fuel type
carSchema.statics.filterByFuelType = function(fuelType) {
    return this.find({ fuel_type: fuelType }).sort({ createdAt: -1 });
};

// Static method to get distinct brands
carSchema.statics.getDistinctBrands = function() {
    return this.distinct('brand');
};

// Static method to get distinct fuel types
carSchema.statics.getDistinctFuelTypes = function() {
    return this.distinct('fuel_type');
};

// Static method to update car
carSchema.statics.updateCar = function(id, updateData) {
    return this.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
};

// Static method to delete car
carSchema.statics.deleteCar = function(id) {
    return this.findByIdAndDelete(id);
};

// Static method to search cars
carSchema.statics.searchCars = function(searchTerm) {
    const regex = new RegExp(searchTerm, 'i');
    return this.find({
        $or: [
            { name: regex },
            { brand: regex },
            { model: regex },
            { description: regex }
        ]
    }).sort({ createdAt: -1 });
};

// Static method to get cars for comparison
carSchema.statics.getCarsForComparison = function(carIds) {
    return this.find({ _id: { $in: carIds } });
};

const Car = mongoose.model('Car', carSchema);

module.exports = Car;
