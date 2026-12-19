const mongoose = require('mongoose');

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
    throw new Error('MONGODB_URI environment variable is required');
}

mongoose.connect(mongoUri).catch(err => {
    console.error('MongoDB connection failed:', err);
    process.exit(1);
});

const CustomerSchema = new mongoose.Schema({
    name: String,
    email:{
        type: String,
        require: true,
        unique: true
    }
});

module.exports = mongoose.model('Customer', CustomerSchema);