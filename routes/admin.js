const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Car = require('../models/Car');
const { isAdmin } = require('../middleware/auth');

// Admin dashboard
router.get('/dashboard', isAdmin, async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const carCount = await Car.countDocuments();
        
        res.render('admin/dashboard', {
            title: 'Admin Dashboard',
            userCount,
            carCount,
            user: req.session.user
        });
    } catch (error) {
        console.error('Admin dashboard error:', error);
        req.flash('error_msg', 'Error loading admin dashboard');
        res.redirect('/');
    }
});

// User management routes
router.get('/users', isAdmin, async (req, res) => {
    try {
        const users = await User.getAllUsers();
        res.render('admin/users', {
            title: 'Manage Users',
            users,
            user: req.session.user
        });
    } catch (error) {
        console.error('Users list error:', error);
        req.flash('error_msg', 'Error loading users');
        res.redirect('/admin/dashboard');
    }
});

router.get('/users/new', isAdmin, (req, res) => {
    res.render('admin/user-form', {
        title: 'Add New User',
        user: req.session.user
    });
});

router.post('/users', isAdmin, async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        
        if (!username || !email || !password) {
            req.flash('error_msg', 'Username, email, and password are required');
            return res.redirect('/admin/users/new');
        }

        await User.create({ username, email, password, role: role || 'user' });
        req.flash('success_msg', 'User created successfully');
        res.redirect('/admin/users');
    } catch (error) {
        console.error('Create user error:', error);
        req.flash('error_msg', 'Error creating user');
        res.redirect('/admin/users/new');
    }
});

router.get('/users/:id/edit', isAdmin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            req.flash('error_msg', 'User not found');
            return res.redirect('/admin/users');
        }
        
        res.render('admin/user-form', {
            title: 'Edit User',
            user: req.session.user,
            editUser: user
        });
    } catch (error) {
        console.error('Edit user error:', error);
        req.flash('error_msg', 'Error loading user');
        res.redirect('/admin/users');
    }
});

router.put('/users/:id', isAdmin, async (req, res) => {
    try {
        const { username, email, role } = req.body;
        
        if (!username || !email) {
            req.flash('error_msg', 'Username and email are required');
            return res.redirect(`/admin/users/${req.params.id}/edit`);
        }

        await User.updateUser(req.params.id, { username, email, role: role || 'user' });
        req.flash('success_msg', 'User updated successfully');
        res.redirect('/admin/users');
    } catch (error) {
        console.error('Update user error:', error);
        req.flash('error_msg', 'Error updating user');
        res.redirect(`/admin/users/${req.params.id}/edit`);
    }
});

router.delete('/users/:id', isAdmin, async (req, res) => {
    try {
        await User.deleteUser(req.params.id);
        req.flash('success_msg', 'User deleted successfully');
        res.redirect('/admin/users');
    } catch (error) {
        console.error('Delete user error:', error);
        req.flash('error_msg', 'Error deleting user');
        res.redirect('/admin/users');
    }
});

// Car management routes
router.get('/cars', isAdmin, async (req, res) => {
    try {
        const cars = await Car.getAllCars();
        res.render('admin/cars', {
            title: 'Manage Cars',
            cars,
            user: req.session.user
        });
    } catch (error) {
        console.error('Cars list error:', error);
        req.flash('error_msg', 'Error loading cars');
        res.redirect('/admin/dashboard');
    }
});

router.get('/cars/new', isAdmin, (req, res) => {
    res.render('admin/car-form', {
        title: 'Add New Car',
        user: req.session.user
    });
});

router.post('/cars', isAdmin, async (req, res) => {
    try {
        const carData = {
            name: req.body.name,
            brand: req.body.brand,
            model: req.body.model,
            year: parseInt(req.body.year),
            price: parseFloat(req.body.price),
            on_road_price: parseFloat(req.body.on_road_price),
            power_hp: parseInt(req.body.power_hp),
            fuel_type: req.body.fuel_type,
            transmission: req.body.transmission,
            mileage_kmpl: parseFloat(req.body.mileage_kmpl),
            engine_cc: parseInt(req.body.engine_cc),
            seating_capacity: parseInt(req.body.seating_capacity),
            image_url: req.body.image_url || '',
            description: req.body.description || '',
            battery_capacity_kWh: req.body.battery_capacity_kWh ? parseFloat(req.body.battery_capacity_kWh) : undefined,
            range_km: req.body.range_km ? parseInt(req.body.range_km) : undefined,
            tyre_size: req.body.tyre_size || undefined
        };

        await Car.createCar(carData);
        req.flash('success_msg', 'Car added successfully');
        res.redirect('/admin/cars');
    } catch (error) {
        console.error('Create car error:', error);
        req.flash('error_msg', 'Error adding car');
        res.redirect('/admin/cars/new');
    }
});

router.get('/cars/:id/edit', isAdmin, async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) {
            req.flash('error_msg', 'Car not found');
            return res.redirect('/admin/cars');
        }
        
        res.render('admin/car-form', {
            title: 'Edit Car',
            user: req.session.user,
            editCar: car
        });
    } catch (error) {
        console.error('Edit car error:', error);
        req.flash('error_msg', 'Error loading car');
        res.redirect('/admin/cars');
    }
});

router.put('/cars/:id', isAdmin, async (req, res) => {
    try {
        const carData = {
            name: req.body.name,
            brand: req.body.brand,
            model: req.body.model,
            year: parseInt(req.body.year),
            price: parseFloat(req.body.price),
            on_road_price: parseFloat(req.body.on_road_price),
            power_hp: parseInt(req.body.power_hp),
            fuel_type: req.body.fuel_type,
            transmission: req.body.transmission,
            mileage_kmpl: parseFloat(req.body.mileage_kmpl),
            engine_cc: parseInt(req.body.engine_cc),
            seating_capacity: parseInt(req.body.seating_capacity),
            image_url: req.body.image_url || '',
            description: req.body.description || '',
            battery_capacity_kWh: req.body.battery_capacity_kWh ? parseFloat(req.body.battery_capacity_kWh) : undefined,
            range_km: req.body.range_km ? parseInt(req.body.range_km) : undefined,
            tyre_size: req.body.tyre_size || undefined
        };

        await Car.updateCar(req.params.id, carData);
        req.flash('success_msg', 'Car updated successfully');
        res.redirect('/admin/cars');
    } catch (error) {
        console.error('Update car error:', error);
        req.flash('error_msg', 'Error updating car');
        res.redirect(`/admin/cars/${req.params.id}/edit`);
    }
});

router.delete('/cars/:id', isAdmin, async (req, res) => {
    try {
        await Car.deleteCar(req.params.id);
        req.flash('success_msg', 'Car deleted successfully');
        res.redirect('/admin/cars');
    } catch (error) {
        console.error('Delete car error:', error);
        req.flash('error_msg', 'Error deleting car');
        res.redirect('/admin/cars');
    }
});

module.exports = router;
