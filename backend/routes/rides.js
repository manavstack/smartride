const express = require('express');
const router = express.Router();
const Ride = require('../models/Ride');
const { protect } = require('../middleware/auth');

// @route   POST /api/rides
// @desc    Create a new ride
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { from, to, date, time, passengers, price, preferences } = req.body;

    // Build the ride object
    const newRide = new Ride({
      creator: req.user._id,
      from,
      to,
      date,
      time,
      passengers,
      price,
      preferences
    });

    const savedRide = await newRide.save();
    
    // Populate the creator data so frontend can immediately render details if needed
    await savedRide.populate('creator', 'username email');

    res.status(201).json({ success: true, count: 1, data: savedRide });
  } catch (error) {
    console.error('Ride Creation Error:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, error: messages.join(', ') });
    }
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   GET /api/rides/available
// @desc    Get all available rides excluding the ones created by the current user
// @access  Private
router.get('/available', protect, async (req, res) => {
  try {
    // Basic query: filter out rides created by the current user
    let query = {
      creator: { $ne: req.user._id },
      status: 'Available'
    };

    // Apply Search Filters
    if (req.query.from) {
      query.from = { $regex: req.query.from, $options: 'i' };
    }
    if (req.query.to) {
      query.to = { $regex: req.query.to, $options: 'i' };
    }

    const rides = await Ride.find(query)
      .populate('creator', 'username email')
      .sort({ date: 1, time: 1 }); // Sort chronologically

    res.status(200).json({ success: true, count: rides.length, data: rides });
  } catch (error) {
    console.error('Fetch Available Rides Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   GET /api/rides/me
// @desc    Get rides created by the logged in user
// @access  Private
router.get('/me', protect, async (req, res) => {
  try {
    const rides = await Ride.find({ creator: req.user._id })
      .populate('creator', 'username email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: rides.length, data: rides });
  } catch (error) {
    console.error('Fetch User Rides Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   PUT /api/rides/:id
// @desc    Update a ride
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    let ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({ success: false, error: 'Ride not found' });
    }

    // Make sure user owns ride
    if (ride.creator.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, error: 'User not authorized to update this ride' });
    }

    const { from, to, date, time, passengers, price, preferences } = req.body;

    ride = await Ride.findByIdAndUpdate(
      req.params.id,
      { from, to, date, time, passengers, price, preferences },
      { new: true, runValidators: true }
    ).populate('creator', 'username email');

    res.status(200).json({ success: true, data: ride });
  } catch (error) {
    console.error('Update Ride Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   DELETE /api/rides/:id
// @desc    Delete a ride
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({ success: false, error: 'Ride not found' });
    }

    // Make sure user owns ride
    if (ride.creator.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, error: 'User not authorized to delete this ride' });
    }

    await ride.deleteOne();

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    console.error('Delete Ride Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

module.exports = router;
