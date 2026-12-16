const mongoose = require('mongoose');
const Note = require('../models/Note');

/**
 * @desc    Fetch all notes belonging to the logged-in user
 * @route   GET /api/notes
 */
const getNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ user: req.user._id }).sort({ updatedAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new note for the logged-in user
 * @route   POST /api/notes
 */
const createNote = async (req, res, next) => {
  try {
    const title = req.body.title ? req.body.title.trim() : '';
    const description = req.body.description ? req.body.description.trim() : '';

    if (!title || !description) {
      return res.status(400).json({
        message: 'Both title and description are required.',
      });
    }

    const note = await Note.create({
      user: req.user._id,
      title,
      description,
    });
    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing note owned by the logged-in user
 * @route   PUT /api/notes/:id
 */
const updateNote = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid note ID.' });
    }

    const title = req.body.title ? req.body.title.trim() : '';
    const description = req.body.description ? req.body.description.trim() : '';

    if (!title || !description) {
      return res.status(400).json({
        message: 'Both title and description are required.',
      });
    }

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found.' });
    }

    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this note.' });
    }

    note.title = title;
    note.description = description;
    const updatedNote = await note.save();

    res.status(200).json(updatedNote);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a note owned by the logged-in user
 * @route   DELETE /api/notes/:id
 */
const deleteNote = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid note ID.' });
    }

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found.' });
    }

    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this note.' });
    }

    await note.deleteOne();

    res.status(200).json({
      message: 'Note deleted successfully.',
      id: note._id,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
};
