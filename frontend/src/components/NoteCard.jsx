import React from 'react';

const CARD_ACCENTS = [
  'accent-indigo',
  'accent-violet',
  'accent-teal',
  'accent-amber',
  'accent-rose',
];

function NoteCard({ note, index, onEdit, onDelete }) {
  const accentClass = CARD_ACCENTS[index % CARD_ACCENTS.length];
  const formattedDate = new Date(note.updatedAt || note.createdAt).toLocaleDateString(
    undefined,
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }
  );

  return (
    <article className={`note-card glass-panel ${accentClass}`}>
      <div className="note-card-accent" aria-hidden="true" />
      <div className="note-card-body">
        <h2 className="note-card-title">{note.title}</h2>
        <p className="note-card-description">{note.description}</p>
      </div>

      <div className="note-card-footer">
        <span className="note-card-date">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          {formattedDate}
        </span>

        <div className="note-card-actions">
          <button
            type="button"
            className="btn btn-edit"
            onClick={() => onEdit(note)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Edit
          </button>
          <button
            type="button"
            className="btn btn-delete"
            onClick={() => onDelete(note._id)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
            </svg>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default NoteCard;
