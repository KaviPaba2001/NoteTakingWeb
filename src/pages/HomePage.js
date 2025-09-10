import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoAdd, IoFileTrayStackedOutline } from 'react-icons/io5';
import { useNotes } from '../context/NotesContext';
import NoteCard from '../components/NoteCard';
import LoadingSpinner from '../components/LoadingSpinner';
import styles from './HomePage.module.css';
import defaultIcon from '../assets/icon.png'; // Import the default icon as a fallback

const HomePage = () => {
  // Add userProfile to the destructuring
  const { notes, loading, deleteNote, userProfile } = useNotes();
  const navigate = useNavigate();

  // Function to get a greeting based on the time of day
  const getGreeting = () => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
      return 'Good morning';
    } else if (currentHour < 18) {
      return 'Good afternoon';
    } else {
      return 'Good evening';
    }
  };

  const handleDeleteNote = (noteId) => {
    if (window.confirm('Are you sure you want to permanently delete this note?')) {
      deleteNote(noteId);
    }
  };

  const renderEmptyState = () => (
    <div className={styles.emptyContainer}>
      <div className={styles.emptyIconContainer}>
        <IoFileTrayStackedOutline size={60} color="var(--primary)" />
      </div>
      <h2 className={styles.emptyTitle}>Your Canvas is Empty</h2>
      <p className={styles.emptySubtitle}>Let's create something amazing. Click the '+' button to begin.</p>
    </div>
  );

  if (loading && !notes.length) {
    return <LoadingSpinner />;
  }

  const sortedNotes = [...notes].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  return (
    <div className={styles.container}>
      {/* Updated Header Section */}
      <header className={styles.header}>
        <div className={styles.profileHeader}>
          <img
            src={userProfile.imageUri || defaultIcon}
            alt="Profile"
            className={styles.profilePic}
          />
          <div>
            <h1 className={styles.greeting}>{getGreeting()}</h1>
            <p className={styles.userName}>{userProfile.name}</p>
          </div>
        </div>
        <div className={styles.notesTitleContainer}>
            <h2 className={styles.headerTitle}>My Notes</h2>
            <p className={styles.noteCount}>{notes.length} {notes.length === 1 ? 'Note' : 'Notes'}</p>
        </div>
      </header>

      {notes.length === 0 ? renderEmptyState() : (
        <div className={styles.notesGrid}>
          {sortedNotes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onClick={() => navigate(`/note/${note.id}`)}
              onEdit={() => navigate(`/edit/${note.id}`)}
              onDelete={() => handleDeleteNote(note.id)}
            />
          ))}
        </div>
      )}

      <button className={styles.fab} onClick={() => navigate('/new')}>
        <IoAdd size={32} color="white" />
      </button>
    </div>
  );
};

export default HomePage;