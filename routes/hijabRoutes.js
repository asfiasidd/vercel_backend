const express = require('express');
const router = express.Router();
const { getHijabs, getHijab } = require('../controllers/hijabController');

// @route    GET api/hijabs
// @desc     Get all hijabs
// @access   Public
router.get('/', getHijabs);

// @route    GET api/hijabs/:id
// @desc     Get single hijab
// @access   Public
router.get('/:id', getHijab);

module.exports = router;