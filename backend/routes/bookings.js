const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Ride = require('../models/Ride');
const { protect } = require('../middleware/auth');

// @route   POST /api/bookings
// @desc    Request to book a seat on a ride
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { rideId } = req.body;

    const ride = await Ride.findById(rideId).populate('creator');
    if (!ride) {
      return res.status(404).json({ success: false, error: 'Ride not found' });
    }

    if (ride.creator._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, error: 'You cannot book your own published ride' });
    }

    if (ride.status === 'Full') {
      return res.status(400).json({ success: false, error: 'Ride is already fully booked' });
    }

    // Check if exactly this user already requested exactly this ride
    const existing = await Booking.findOne({ ride: rideId, passenger: req.user._id });
    if (existing) {
      return res.status(400).json({ success: false, error: 'You have already sent a request for this ride' });
    }

    const newBooking = new Booking({
      ride: rideId,
      passenger: req.user._id
    });

    await newBooking.save();

    res.status(201).json({ success: true, data: newBooking });
  } catch (error) {
    console.error('Booking Creation Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   GET /api/bookings/inbox
// @desc    Get all booking requests (Both Received as Driver and Sent as Passenger)
// @access  Private
router.get('/inbox', protect, async (req, res) => {
  try {
    // 1. Find all rides explicitly owned by the user
    const userRides = await Ride.find({ creator: req.user._id });
    const userRideIds = userRides.map(r => r._id);

    // 2. Fetch Received requests (You are the Driver)
    const received = await Booking.find({ ride: { $in: userRideIds } })
      .populate('passenger', 'username email phone')
      .populate('ride', 'from to date time price status')
      .sort({ createdAt: -1 });

    // 3. Fetch Sent requests (You are the Passenger)
    const sent = await Booking.find({ passenger: req.user._id })
      .populate({
        path: 'ride',
        select: 'from to date time price status creator',
        populate: { path: 'creator', select: 'username email phone' }
      })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: { received, sent } });
  } catch (error) {
    console.error('Inbox Fetch Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   PUT /api/bookings/:id/respond
// @desc    Approve or Deny a specific target booking request
// @access  Private
router.put('/:id/respond', protect, async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['Accepted', 'Rejected'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid response status' });
    }

    const booking = await Booking.findById(req.params.id)
      .populate('ride')
      .populate('passenger');
      
    if (!booking) {
      return res.status(404).json({ success: false, error: 'Booking request not found' });
    }

    const ride = booking.ride;
    
    // Authorization logic Check: Ensure exactly only the driver can review it
    if (ride.creator.toString() !== req.user._id.toString()) {
         return res.status(401).json({ success: false, error: 'Not authorized to respond to this booking' });
    }

    if (booking.status !== 'Pending') {
      return res.status(400).json({ success: false, error: `Booking has already been ${booking.status.toLowerCase()}` });
    }

    // Logic for explicitly processing Accepted triggers 
    if (status === 'Accepted') {
      if (ride.passengers <= 0 || ride.status === 'Full') {
         return res.status(400).json({ success: false, error: 'Ride is currently completely full' });
      }

      ride.passengers -= 1;
      
      // Close the booking implicitly dropping limits completely down sequentially!
      if (ride.passengers === 0) {
        ride.status = 'Full';
      }
      
      await ride.save();
    }

    booking.status = status;
    await booking.save();

    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    console.error('Booking Response Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

module.exports = router;
