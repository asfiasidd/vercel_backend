const express = require('express');
const router = express.Router();
const { getReviews, addReview } = require('../controllers/reviewController');
const auth = require('../middleware/auth');

// @route    GET api/reviews/:hijabId
// @desc     Get reviews for a hijab
// @access   Public
router.get('/:hijabId', getReviews);

// @route    POST api/reviews/:hijabId
// @desc     Add review
// @access   Private
router.post('/:hijabId', auth, addReview);

module.exports = router;