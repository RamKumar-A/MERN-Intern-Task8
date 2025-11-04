const User = require('../models/userModel.js');

const getMe = (req, res, next) => {
  req.params.id = req.user.id;
  next();
};

const updateMe = async (req, res) => {
  if (req.body.password || req.body.passwordConfirm) {
    return res.status(400).json({
      status: 'fail',
      message:
        'This route not for updating password. Please use /updatePassword',
    });
  }

  const filteredBody = {
    name: req.body.name,
    email: req.body.email,
  };

  if (!filteredBody?.name || !filteredBody?.email) {
    return res.status(400).json({
      status: 'fail',
      message: 'name and email should not be empty',
    });
  }

  const user = await User.findByIdAndUpdate(req.user.id, filteredBody, {
    new: true,
    runValidators: true,
  });

  await user.save();
  res.status(200).json({
    status: 'success',
    data: {
      data: user,
    },
  });
};

const getUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  res.status(200).json({
    status: 'success',
    data: user,
  });
};

module.exports = { getMe, getUser, updateMe };
