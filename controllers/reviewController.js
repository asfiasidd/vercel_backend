const Review = require('../models/Review');
const Hijab = require('../models/Hijab');

// @desc    Get reviews for a hijab
// @route   GET /api/reviews/:hijabId
// @access  Public
exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ hijab: req.params.hijabId })
      .populate('user', 'username')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @desc    Add review
// @route   POST /api/reviews/:hijabId
// @access  Private
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    // Check if hijab exists
    const hijab = await Hijab.findById(req.params.hijabId);
    if (!hijab) {
      return res.status(404).json({ msg: 'Hijab not found' });
    }

    // Check if user already reviewed this hijab
    const existingReview = await Review.findOne({
      hijab: req.params.hijabId,
      user: req.user.id
    });

    if (existingReview) {
      return res.status(400).json({ msg: 'You have already reviewed this hijab' });
    }

    // Create new review
    const review = new Review({
      hijab: req.params.hijabId,
      user: req.user.id,
      rating,
      comment
    });

    await review.save();

    res.json(review);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};