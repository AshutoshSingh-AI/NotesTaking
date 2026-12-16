const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Note title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Note description is required'],
      trim: true,
    },
  },
  {
    // Automatically adds createdAt and updatedAt Date fields
    timestamps: true,
  }
);

module.exports = mongoose.model('Note', noteSchema);
