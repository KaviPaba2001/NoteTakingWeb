import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { NotesProvider } from './context/NotesContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import CategoriesPage from './pages/CategoriesPage';
import SettingsPage from './pages/SettingsPage';
import AddEditNotePage from './pages/AddEditNotePage';
import NoteDetailPage from './pages/NoteDetailPage';
import LegalPage from './pages/LegalPage';
import './App.css';

function App() {
  return (
    <NotesProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/new" element={<AddEditNotePage />} />
          <Route path="/edit/:noteId" element={<AddEditNotePage />} />
          <Route path="/note/:noteId" element={<NoteDetailPage />} />
          <Route path="/legal/:page" element={<LegalPage />} />
        </Routes>
      </Layout>
    </NotesProvider>
  );
}

export default App;