const mongoose = require('mongoose');

const testConnection = async () => {
    try {
        console.log('Testing connection to mongodb://127.0.0.1:27017/ ...');
        await mongoose.connect('mongodb://127.0.0.1:27017/test');
        console.log('SUCCESS: Connected to 127.0.0.1:27017');
        await mongoose.disconnect();
    } catch (err) {
        console.error('FAILED (127.0.0.1):', err.message);
        
        try {
            console.log('Testing connection to mongodb://localhost:27017/ ...');
            await mongoose.connect('mongodb://localhost:27017/test');
            console.log('SUCCESS: Connected to localhost:27017');
            await mongoose.disconnect();
        } catch (err2) {
            console.error('FAILED (localhost):', err2.message);
        }
    }
    process.exit();
};

testConnection();
