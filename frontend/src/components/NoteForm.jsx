import React, { useState, useEffect } from 'react';

function NoteForm({ initialNote, onSave, onCancel, isSubmitting }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title || '');
      setDescription(initialNote.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
    setValidationError('');
  }, [initialNote]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle || !trimmedDescription) {
      setValidationError('Please enter both a title and a description.');
      return;
    }

    setValidationError('');
    onSave({ title: trimmedTitle, description: trimmedDescription });
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="note-form-title">
      <div className="note-form-card glass-panel">
        <div className="modal-header">
          <h2 id="note-form-title" className="note-form-heading">
            {initialNote ? 'Edit Note' : 'Create New Note'}
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onCancel}
            disabled={isSubmitting}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {validationError && (
          <div className="alert alert-error" role="alert">
            <span>{validationError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="note-form">
          <div className="form-group">
            <label htmlFor="note-title" className="form-label">
              Title
            </label>
            <input
              id="note-title"
              type="text"
              className="form-input"
              placeholder="Give your note a clear title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isSubmitting}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="note-description" className="form-label">
              Description
            </label>
            <textarea
              id="note-description"
              className="form-textarea"
              rows="5"
              placeholder="Write your thoughts, tasks, or reminders..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-cancel"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-gradient"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Save Note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NoteForm;
