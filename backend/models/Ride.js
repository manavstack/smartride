const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  from: {
    type: String,
    required: [true, 'Please provide a starting location'],
    trim: true
  },
  to: {
    type: String,
    required: [true, 'Please provide a destination'],
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'Please provide the ride date']
  },
  time: {
    type: String,
    required: [true, 'Please provide the ride time']
  },
  passengers: {
    type: Number,
    required: [true, 'Please specify available seats'],
    min: 1,
    max: 10
  },
  price: {
    type: Number,
    required: [true, 'Please set a price per seat']
  },
  preferences: {
    smoking: { type: Boolean, default: false },
    pets: { type: Boolean, default: false },
    music: { type: Boolean, default: false }
  },
  status: {
    type: String,
    enum: ['Available', 'Full', 'Completed', 'Cancelled'],
    default: 'Available'
  }
}, {
  timestamps: true
});

const Ride = mongoose.model('Ride', rideSchema);
module.exports = Ride;
