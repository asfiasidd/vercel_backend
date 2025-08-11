const Hijab = require('../models/Hijab');
const Review = require('../models/Review');

// @desc    Get all hijab styles
// @route   GET /api/hijabs
// @access  Public
exports.getHijabs = async (req, res) => {
  try {
    const hijabs = await Hijab.find();
    res.json(hijabs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @desc    Get single hijab style
// @route   GET /api/hijabs/:id
// @access  Public
exports.getHijab = async (req, res) => {
  try {
    const hijab = await Hijab.findById(req.params.id);
    
    if (!hijab) {
      return res.status(404).json({ msg: 'Hijab not found' });
    }

    res.json(hijab);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Hijab not found' });
    }
    res.status(500).send('Server error');
  }
};