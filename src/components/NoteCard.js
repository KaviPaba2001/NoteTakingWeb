import React from 'react';
import { IoPersonOutline, IoBriefcaseOutline, IoSchoolOutline, IoBulbOutline, IoCartOutline, IoAirplaneOutline, IoFitnessOutline, IoFolderOutline, IoCreateOutline, IoTrashOutline } from 'react-icons/io5';
import { CATEGORIES } from '../utils/constants';
import styles from './NoteCard.module.css';

// A helper to dynamically select the icon component
const iconMap = {
  IoPersonOutline, IoBriefcaseOutline, IoSchoolOutline, IoBulbOutline, IoCartOutline, IoAirplaneOutline, IoFitnessOutline, IoFolderOutline
};

const NoteCard = ({ note, onClick, onDelete, onEdit }) => {
  const category = CATEGORIES.find(cat => cat.id === note.category) || CATEGORIES[CATEGORIES.length - 1];
  const IconComponent = iconMap[category.icon];

  const formatDate = (dateString) => new Date(dateString).toLocaleString();
  const truncateText = (text, maxLength = 100) => text && text.length > maxLength ? text.substring(0, maxLength) + '...' : text;

  // Prevent card click from triggering when buttons are clicked
  const handleEditClick = (e) => {
    e.stopPropagation();
    onEdit();
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    onDelete();
  };

  return (
    <div className={styles.card} onClick={onClick} style={{ borderLeftColor: category.color }}>
      <div className={styles.header}>
        <div className={styles.category} style={{ backgroundColor: `${category.color}20`}}>
          {IconComponent && <IconComponent size={16} color={category.color} />}
          <span style={{ color: category.color }}>{category.name}</span>
        </div>
        <div className={styles.actions}>
          <button onClick={handleEditClick} className={styles.actionButton}>
            <IoCreateOutline size={20} />
          </button>
          <button onClick={handleDeleteClick} className={`${styles.actionButton} ${styles.deleteButton}`}>
            <IoTrashOutline size={20} />
          </button>
        </div>
      </div>
      <h3 className={styles.title}>{note.title}</h3>
      <p className={styles.content}>{truncateText(note.content)}</p>
      {note.tags && note.tags.length > 0 && (
        <div className={styles.tagsContainer}>
          {note.tags.slice(0, 3).map((tag, index) => (
            <span key={index} className={styles.tag}>{tag}</span>
          ))}
        </div>
      )}
      <p className={styles.date}>{formatDate(note.updatedAt)}</p>
    </div>
  );
};

export default NoteCard;