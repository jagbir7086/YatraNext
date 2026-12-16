import Booking from "../models/Booking.js";

export const createBooking = async (req, res) => {
  try {
    const {
      bookingType = "hotel",
      hotelName = "",
      destination,
      checkin = "",
      checkout = "",
      adults = 2,
      rooms = 1,
      guestName,
      guestEmail,
      guestPhone = "",
      totalAmount = 0,
      currency = "INR",
    } = req.body;

    if (!destination?.trim() || !guestName?.trim() || !guestEmail?.trim()) {
      return res.status(400).json({
        message: "Destination, guest name, and guest email are required",
      });
    }

    const booking = await Booking.create({
      user: req.user?._id || undefined,
      bookingType,
      hotelName: hotelName.trim(),
      destination: destination.trim(),
      checkin,
      checkout,
      adults: Number(adults) || 2,
      rooms: Number(rooms) || 1,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim().toLowerCase(),
      guestPhone: guestPhone.trim(),
      totalAmount: Number(totalAmount) || 0,
      currency,
    });

    return res.status(201).json({
      message: "Booking confirmed successfully",
      booking,
    });
  } catch (err) {
    console.error("Create booking error:", err.message);
    return res.status(500).json({ message: "Failed to create booking" });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      $or: [{ user: req.user._id }, { guestEmail: req.user.email }],
    }).sort({ createdAt: -1 });

    return res.json({ bookings });
  } catch (err) {
    console.error("Fetch bookings error:", err.message);
    return res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const isOwner =
      (booking.user && booking.user.toString() === req.user._id.toString()) ||
      booking.guestEmail === req.user.email;

    if (!isOwner) {
      return res.status(403).json({ message: "Not authorized for this booking" });
    }

    booking.status = "cancelled";
    await booking.save();

    return res.json({
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (err) {
    console.error("Cancel booking error:", err.message);
    return res.status(500).json({ message: "Failed to cancel booking" });
  }
};
