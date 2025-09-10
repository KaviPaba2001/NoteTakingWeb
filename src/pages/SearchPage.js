import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoSparklesOutline, IoSadOutline } from 'react-icons/io5';
import { useNotes } from '../context/NotesContext';
import SearchBar from '../components/SearchBar';
import NoteCard from '../components/NoteCard';
import styles from './SearchPage.module.css';

const SearchPage = () => {
  const { notes, searchNotes, deleteNote } = useNotes();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
    } else {
      setResults(searchNotes(query));
    }
  }, [query, notes]);

  const handleDeleteNote = (noteId) => {
    if (window.confirm('Are you sure?')) {
      deleteNote(noteId);
    }
  };

  const renderEmptyState = (icon, title, subtitle) => (
    <div className={styles.emptyContainer}>
      <div className={styles.emptyIconContainer}>{icon}</div>
      <h2 className={styles.emptyTitle}>{title}</h2>
      <p className={styles.emptySubtitle}>{subtitle}</p>
    </div>
  );

  return (
    <div className={styles.container}>
      <SearchBar
        value={query}
        onChangeText={setQuery}
        onClear={() => setQuery('')}
        placeholder="Search by title, content, or tags..."
      />
      {results.length > 0 && <h3 className={styles.resultsHeader}>Search Results</h3>}
      <div className={styles.resultsGrid}>
        {results.map(note => (
          <NoteCard
            key={note.id}
            note={note}
            onClick={() => navigate(`/note/${note.id}`)}
            onEdit={() => navigate(`/edit/${note.id}`)}
            onDelete={() => handleDeleteNote(note.id)}
          />
        ))}
      </div>
      
      {query.trim().length > 0 && results.length === 0 &&
        renderEmptyState(
          <IoSadOutline size={70} color="var(--primary)" />,
          "No Results Found",
          "Try using different or more general keywords."
        )
      }

      {query.trim().length === 0 &&
        renderEmptyState(
          <IoSparklesOutline size={70} color="var(--primary)" />,
          "Search Your Notes",
          "Find any note instantly by its title, content, or tags."
        )
      }
    </div>
  );
};

export default SearchPage;