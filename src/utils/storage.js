const NOTES_KEY = '@notes';
const PROFILE_KEY = '@userProfile';

// Helper function to handle JSON parsing with errors
const getParsedItem = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error parsing JSON from localStorage key "${key}":`, error);
    return defaultValue;
  }
};

export const storage = {
  getProfile() {
    return getParsedItem(PROFILE_KEY, { name: 'Guest', imageUri: null });
  },
  saveProfile(profile) {
    try {
      const currentProfile = this.getProfile();
      const newProfile = { ...currentProfile, ...profile };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(newProfile));
      return true;
    } catch (error) {
      console.error('Error saving profile:', error);
      return false;
    }
  },

  getNotes() {
    return getParsedItem(NOTES_KEY, []);
  },
  saveNotes(notes) {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
      return true;
    } catch (error) {
      console.error('Error saving notes:', error);
      return false;
    }
  },
  addNote(note) {
    const notes = this.getNotes();
    const newNote = {
      ...note,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    notes.push(newNote);
    this.saveNotes(notes);
    return newNote;
  },
  updateNote(noteId, updates) {
    const notes = this.getNotes();
    const noteIndex = notes.findIndex(note => note.id === noteId);
    if (noteIndex !== -1) {
      notes[noteIndex] = {
        ...notes[noteIndex],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      this.saveNotes(notes);
      return notes[noteIndex];
    }
    return null;
  },
  deleteNote(noteId) {
    let notes = this.getNotes();
    notes = notes.filter(note => note.id !== noteId);
    this.saveNotes(notes);
    return true;
  },
  clearAll() {
    try {
      localStorage.removeItem(NOTES_KEY);
      localStorage.removeItem(PROFILE_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing data:', error);
      return false;
    }
  },
};