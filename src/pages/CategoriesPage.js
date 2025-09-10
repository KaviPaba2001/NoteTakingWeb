import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoDocumentsOutline, IoFolderOpenOutline } from 'react-icons/io5';
import { useNotes } from '../context/NotesContext';
import { CATEGORIES } from '../utils/constants';
import NoteCard from '../components/NoteCard';
import styles from './CategoriesPage.module.css';

// A helper to dynamically select the icon component
const iconMap = Object.fromEntries(
  CATEGORIES.map(cat => [cat.icon, require('react-icons/io5')[cat.icon]])
);

const CategoriesPage = () => {
  const { notes, getNotesByCategory, deleteNote } = useNotes();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navigate = useNavigate();

  const getCategoryStats = () => {
    const stats = { all: notes.length };
    CATEGORIES.forEach(category => {
      stats[category.id] = notes.filter(note => note.category === category.id).length;
    });
    return stats;
  };

  const categoryStats = getCategoryStats();
  const filteredNotes = getNotesByCategory(selectedCategory);
  
  const allCategoriesItem = { id: 'all', name: 'All Notes', color: 'var(--primary)', icon: <IoDocumentsOutline size={24} /> };
  
  const selectedCategoryName = 
    selectedCategory === 'all' 
    ? 'All Notes' 
    : CATEGORIES.find(cat => cat.id === selectedCategory)?.name;

  return (
    <div className={styles.container}>
      <h1 className={styles.headerTitle}>Categories</h1>
      <div className={styles.categoriesList}>
        {[allCategoriesItem, ...CATEGORIES].map(item => {
          const isAll = item.id === 'all';
          const isSelected = selectedCategory === item.id;
          const noteCount = categoryStats[item.id] || 0;
          const IconComponent = !isAll ? iconMap[item.icon] : null;

          return (
            <button 
              key={item.id} 
              className={`${styles.categoryItem} ${isSelected ? styles.selected : ''}`}
              style={isSelected ? { backgroundColor: item.color, color: 'white' } : {}}
              onClick={() => setSelectedCategory(item.id)}
            >
              {isAll ? item.icon : <IconComponent size={24} color={isSelected ? 'white' : item.color} />}
              <div className={styles.categoryInfo}>
                <span className={styles.categoryName} style={!isSelected ? { color: 'var(--text)' } : {}}>{item.name}</span>
                <span className={styles.categoryCount} style={!isSelected ? { color: 'var(--text-secondary)'} : {}}>{noteCount} note{noteCount !== 1 && 's'}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className={styles.notesSection}>
        <h2 className={styles.notesHeaderText}>{selectedCategoryName}</h2>
        {filteredNotes.length > 0 ? (
          <div className={styles.notesGrid}>
            {filteredNotes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onClick={() => navigate(`/note/${note.id}`)}
                onEdit={() => navigate(`/edit/${note.id}`)}
                onDelete={() => {
                  if (window.confirm('Are you sure?')) deleteNote(note.id);
                }}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyContainer}>
            <div className={styles.emptyIconContainer}>
                <IoFolderOpenOutline size={70} color="var(--primary)" />
            </div>
            <h3 className={styles.emptyTitle}>No Notes Here</h3>
            <p className={styles.emptySubtitle}>This category is currently empty.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoriesPage;