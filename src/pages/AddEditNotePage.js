import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useNotes } from '../context/NotesContext';
import CategoryPicker from '../components/CategoryPicker';
import styles from './AddEditNotePage.module.css';

const AddEditNotePage = () => {
  const { notes, addNote, updateNote } = useNotes();
  const { noteId } = useParams();
  const navigate = useNavigate();

  const isEditing = !!noteId;
  const existingNote = isEditing ? notes.find(n => n.id === noteId) : null;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('personal');
  const [tags, setTags] = useState('');
  const [saving, setSaving] = useState(false);
  
  useEffect(() => {
    if (isEditing && existingNote) {
      setTitle(existingNote.title);
      setContent(existingNote.content);
      setCategory(existingNote.category);
      setTags(existingNote.tags?.join(', ') || '');
    }
  }, [noteId, existingNote, isEditing]);

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Title is required.');
      return;
    }
    setSaving(true);
    const noteData = {
      title: title.trim(),
      content: content.trim(),
      category,
      tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
    };

    if (isEditing) {
      updateNote(existingNote.id, noteData);
    } else {
      addNote(noteData);
    }
    
    setSaving(false);
    navigate('/');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>{isEditing ? 'Edit Note' : 'Add New Note'}</h1>
      </header>
      <form onSubmit={handleSave} className={styles.form}>
        <div className={styles.inputGroup}>
          <label htmlFor="title" className={styles.label}>Title</label>
          <input
            id="title"
            type="text"
            className={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What's on your mind?"
            autoFocus
          />
        </div>

        <CategoryPicker selectedCategory={category} onCategorySelect={setCategory} />

        <div className={styles.inputGroup}>
          <label htmlFor="tags" className={styles.label}>Tags (comma separated)</label>
          <input
            id="tags"
            type="text"
            className={styles.input}
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="e.g. work, important, ideas"
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="content" className={styles.label}>Content</label>
          <textarea
            id="content"
            className={`${styles.input} ${styles.contentInput}`}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing here..."
          />
        </div>
        
        <div className={styles.actions}>
            <button type="button" className={styles.cancelButton} onClick={() => navigate(-1)}>
                Cancel
            </button>
            <button type="submit" className={styles.saveButton} disabled={saving || !title.trim()}>
                {saving ? 'Saving...' : 'Save Note'}
            </button>
        </div>
      </form>
    </div>
  );
};

export default AddEditNotePage;