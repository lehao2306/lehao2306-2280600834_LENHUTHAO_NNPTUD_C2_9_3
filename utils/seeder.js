require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../schemas/users');
const Role = require('../schemas/roles');
const connectDB = require('../configs/database');

const seedData = async () => {
    try {
        await connectDB();

        // 1. Create or get "user" role
        let userRole = await Role.findOne({ name: 'user' });
        if (!userRole) {
            userRole = await Role.create({
                name: 'user',
                description: 'Default user role'
            });
            console.log('Created "user" role');
        }

        // 2. Create Test User 1
        const user1Data = {
            username: 'user1',
            password: 'password123',
            email: 'user1@example.com',
            fullName: 'Test User One',
            role: userRole._id
        };

        let user1 = await User.findOne({ username: user1Data.username });
        if (!user1) {
            user1 = await User.create(user1Data);
            console.log('Created user1: password1123');
        } else {
            console.log('user1 already exists');
        }

        // 3. Create Test User 2
        const user2Data = {
            username: 'user2',
            password: 'password123',
            email: 'user2@example.com',
            fullName: 'Test User Two',
            role: userRole._id
        };

        let user2 = await User.findOne({ username: user2Data.username });
        if (!user2) {
            user2 = await User.create(user2Data);
            console.log('Created user2: password123');
        } else {
            console.log('user2 already exists');
        }

        console.log('Seeding completed successfully');
        process.exit();
    } catch (err) {
        console.error('Seeding failed:', err.message);
        process.exit(1);
    }
};

seedData();
