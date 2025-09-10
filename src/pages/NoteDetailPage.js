import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IoCreateOutline, IoTrashOutline, IoShareOutline } from 'react-icons/io5';
import { useNotes } from '../context/NotesContext';
import { CATEGORIES } from '../utils/constants';
import LoadingSpinner from '../components/LoadingSpinner';
import styles from './NoteDetailPage.module.css';

const iconMap = Object.fromEntries(
  CATEGORIES.map(cat => [cat.icon, require('react-icons/io5')[cat.icon]])
);

const NoteDetailPage = () => {
  const { notes, deleteNote } = useNotes();
  const { noteId } = useParams();
  const navigate = useNavigate();
  
  const note = notes.find(n => n.id === noteId);

  if (!note) {
    return <LoadingSpinner />;
  }
  
  const category = CATEGORIES.find(cat => cat.id === note.category) || CATEGORIES[CATEGORIES.length - 1];
  const IconComponent = iconMap[category.icon];

  const handleDelete = () => {
    if (window.confirm('This action is permanent. Are you sure?')) {
      deleteNote(note.id);
      navigate('/');
    }
  };

  const handleShare = () => {
    if (navigator.share) {
        navigator.share({ title: note.title, text: note.content });
    } else {
        alert("Web Share is not available on your browser.");
    }
  };

  const formatDate = (dateString) => new Date(dateString).toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.meta}>
          <div className={styles.categoryBadge} style={{ backgroundColor: `${category.color}30` }}>
            <IconComponent size={16} color={category.color} />
            <span style={{ color: category.color }}>{category.name}</span>
          </div>
          <span className={styles.dateText}>Last updated on {formatDate(note.updatedAt)}</span>
        </div>
        <div className={styles.actions}>
          <button onClick={handleShare}><IoShareOutline size={20} /> Share</button>
          <button onClick={() => navigate(`/edit/${note.id}`)}><IoCreateOutline size={20} /> Edit</button>
          <button onClick={handleDelete} className={styles.deleteButton}><IoTrashOutline size={20} /> Delete</button>
        </div>
      </header>

      <h1 className={styles.title}>{note.title}</h1>

      {note.tags && note.tags.length > 0 && (
        <div className={styles.tagsContainer}>
          {note.tags.map((tag, index) => (
            <span key={index} className={styles.tag}>#{tag}</span>
          ))}
        </div>
      )}

      <div className={styles.content} dangerouslySetInnerHTML={{ __html: note.content.replace(/\n/g, '<br />') || 'This note has no content.' }} />
    </div>
  );
};

export default NoteDetailPage;