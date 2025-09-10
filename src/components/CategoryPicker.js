import React, { useState } from 'react';
import { IoChevronDown, IoCloseCircle, IoCheckmarkCircle } from 'react-icons/io5';
import { CATEGORIES } from '../utils/constants';
import styles from './CategoryPicker.module.css';

// A helper to dynamically select the icon component
const iconMap = Object.fromEntries(
  CATEGORIES.map(cat => [cat.icon, require('react-icons/io5')[cat.icon]])
);

const CategoryPicker = ({ selectedCategory, onCategorySelect }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const selectedCat = CATEGORIES.find(cat => cat.id === selectedCategory) || CATEGORIES[CATEGORIES.length - 1];
  const SelectedIcon = iconMap[selectedCat.icon];

  return (
    <div className={styles.container}>
      <button className={styles.selector} onClick={() => setModalVisible(true)} style={{ borderColor: selectedCat.color }}>
        <SelectedIcon size={20} color={selectedCat.color} />
        <span className={styles.selectedText} style={{ color: selectedCat.color }}>
          {selectedCat.name}
        </span>
        <IoChevronDown size={22} color="var(--text-secondary)" />
      </button>

      {modalVisible && (
        <div className={styles.modalOverlay} onClick={() => setModalVisible(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Select Category</h3>
              <button onClick={() => setModalVisible(false)} className={styles.closeButton}>
                <IoCloseCircle size={28} />
              </button>
            </div>
            <div className={styles.categoryList}>
              {CATEGORIES.map(item => {
                const ItemIcon = iconMap[item.icon];
                return (
                  <div
                    key={item.id}
                    className={styles.categoryItem}
                    style={{ backgroundColor: selectedCategory === item.id ? `${item.color}20` : 'transparent' }}
                    onClick={() => {
                      onCategorySelect(item.id);
                      setModalVisible(false);
                    }}
                  >
                    <ItemIcon size={24} color={item.color} />
                    <span className={styles.categoryName} style={{ color: item.color }}>{item.name}</span>
                    {selectedCategory === item.id && (
                      <IoCheckmarkCircle size={24} color={item.color} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPicker;