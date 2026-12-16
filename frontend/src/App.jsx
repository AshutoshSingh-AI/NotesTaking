import React, { useState, useEffect, useCallback } from 'react';
import { fetchCurrentUser } from './api/authApi';
import {
  fetchNotes,
  createNote,
  updateNote,
  deleteNote,
} from './api/notesApi';
import AuthPage from './components/AuthPage';
import SearchBar from './components/SearchBar';
import NoteCard from './components/NoteCard';
import NoteForm from './components/NoteForm';

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('my_notes_token') || '');
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('my_notes_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [authChecking, setAuthChecking] = useState(() => Boolean(localStorage.getItem('my_notes_token')));

  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = useCallback(() => {
    localStorage.removeItem('my_notes_token');
    localStorage.removeItem('my_notes_user');
    setToken('');
    setUser(null);
    setNotes([]);
    setSearchQuery('');
    setIsFormOpen(false);
    setEditingNote(null);
    setError('');
  }, []);

  const handleAuthSuccess = (newToken, newUser) => {
    localStorage.setItem('my_notes_token', newToken);
    localStorage.setItem('my_notes_user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
    setError('');
  };

  const loadNotes = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchNotes();
      setNotes(data);
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
        return;
      }
      if (!err.response) {
        setError(
          'Cannot connect to the backend server (http://localhost:5000). Make sure the backend and MongoDB are running.'
        );
      } else {
        setError(err.response.data?.message || 'Failed to load notes.');
      }
    } finally {
      setLoading(false);
    }
  }, [handleLogout]);

  // Verify stored token on startup
  useEffect(() => {
    if (!token) {
      setAuthChecking(false);
      return;
    }

    let isMounted = true;

    const verifySession = async () => {
      try {
        const currentUser = await fetchCurrentUser();
        if (isMounted) {
          setUser(currentUser);
          localStorage.setItem('my_notes_user', JSON.stringify(currentUser));
        }
      } catch (err) {
        if (isMounted && err.response?.status === 401) {
          handleLogout();
        }
      } finally {
        if (isMounted) {
          setAuthChecking(false);
        }
      }
    };

    verifySession();

    return () => {
      isMounted = false;
    };
  }, [token, handleLogout]);

  // Fetch user notes whenever authenticated
  useEffect(() => {
    if (token && !authChecking) {
      loadNotes();
    }
  }, [token, authChecking, loadNotes]);

  const handleOpenAddForm = () => {
    setEditingNote(null);
    setError('');
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (note) => {
    setEditingNote(note);
    setError('');
    setIsFormOpen(true);
  };

  const handleCancelForm = () => {
    setIsFormOpen(false);
    setEditingNote(null);
  };

  const handleSaveNote = async (noteData) => {
    try {
      setSubmitting(true);
      setError('');

      if (editingNote) {
        const updated = await updateNote(editingNote._id, noteData);
        setNotes((prevNotes) =>
          prevNotes.map((note) =>
            note._id === updated._id ? updated : note
          )
        );
      } else {
        const created = await createNote(noteData);
        setNotes((prevNotes) => [created, ...prevNotes]);
      }

      setIsFormOpen(false);
      setEditingNote(null);
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
        return;
      }
      if (!err.response) {
        setError(
          'Cannot connect to the backend server (http://localhost:5000). Make sure the backend and MongoDB are running.'
        );
      } else {
        setError(
          err.response.data?.message || 'Failed to save the note. Please try again.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteNote = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this note?');
    if (!confirmed) return;

    try {
      setError('');
      await deleteNote(id);
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
        return;
      }
      if (!err.response) {
        setError(
          'Cannot connect to the backend server (http://localhost:5000). Make sure the backend and MongoDB are running.'
        );
      } else {
        setError(
          err.response.data?.message || 'Failed to delete the note. Please try again.'
        );
      }
    }
  };

  if (authChecking) {
    return (
      <div className="auth-page">
        <div className="glass-panel status-message">Checking your session...</div>
      </div>
    );
  }

  if (!token) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const userInitials = (user?.name || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <div className="dashboard-shell">
      <div className="bg-orb bg-orb-1" aria-hidden="true" />
      <div className="bg-orb bg-orb-2" aria-hidden="true" />

      <div className="app-container">
        <nav className="top-navbar glass-panel">
          <div className="navbar-brand">
            <div className="brand-icon brand-icon-sm" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="13" y2="17" />
              </svg>
            </div>
            <span className="app-title">My Notes</span>
          </div>

          <div className="navbar-user">
            <div className="user-pill">
              <span className="user-avatar" aria-hidden="true">
                {userInitials}
              </span>
              <span className="user-name">{user?.name || user?.email}</span>
            </div>
            <button type="button" className="btn btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </nav>

        <header className="hero-banner glass-panel">
          <div className="hero-text">
            <h1 className="hero-heading">
              Welcome back, {user?.name?.split(' ')[0] || 'there'}
            </h1>
            <p className="hero-subheading">
              Keep your ideas, reminders, and study notes neatly organized in one place.
            </p>
          </div>

          <div className="hero-stats">
            <div className="stat-badge">
              <span className="stat-value">{notes.length}</span>
              <span className="stat-label">Total Notes</span>
            </div>
            <div className="stat-badge">
              <span className="stat-value">{filteredNotes.length}</span>
              <span className="stat-label">Showing</span>
            </div>
          </div>
        </header>

        <div className="toolbar">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          <button
            type="button"
            className="btn btn-gradient add-note-btn"
            onClick={handleOpenAddForm}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add Note
          </button>
        </div>

        <main className="app-main">
          {error && (
            <div className="alert alert-error glass-panel" role="alert">
              <span>{error}</span>
              <button
                type="button"
                className="alert-dismiss"
                onClick={() => setError('')}
                aria-label="Dismiss error"
              >
                ×
              </button>
            </div>
          )}

          {loading ? (
            <div className="status-message glass-panel">Loading your notes...</div>
          ) : filteredNotes.length === 0 ? (
            <div className="empty-state glass-panel">
              <div className="empty-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="18" x2="12" y2="12" />
                  <line x1="9" y1="15" x2="15" y2="15" />
                </svg>
              </div>
              {notes.length === 0 ? (
                <>
                  <h3>No notes yet</h3>
                  <p>Click &ldquo;Add Note&rdquo; to create your very first note.</p>
                </>
              ) : (
                <>
                  <h3>No matching notes</h3>
                  <p>No notes found with title matching &ldquo;{searchQuery}&rdquo;.</p>
                </>
              )}
            </div>
          ) : (
            <section className="notes-grid" aria-label="Notes list">
              {filteredNotes.map((note, index) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  index={index}
                  onEdit={handleOpenEditForm}
                  onDelete={handleDeleteNote}
                />
              ))}
            </section>
          )}
        </main>
      </div>

      {isFormOpen && (
        <NoteForm
          initialNote={editingNote}
          onSave={handleSaveNote}
          onCancel={handleCancelForm}
          isSubmitting={submitting}
        />
      )}
    </div>
  );
}

export default App;
