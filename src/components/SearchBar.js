import React from 'react';
import { IoSearch, IoCloseCircle } from 'react-icons/io5';
import styles from './SearchBar.module.css';

const SearchBar = ({ value, onChangeText, onClear, placeholder = "Search notes..." }) => {
  return (
    <div className={styles.container}>
      <IoSearch size={22} className={styles.searchIcon} />
      <input
        type="text"
        className={styles.input}
        value={value}
        onChange={(e) => onChangeText(e.target.value)}
        placeholder={placeholder}
      />
      {value.length > 0 && (
        <button onClick={onClear} className={styles.clearButton}>
          <IoCloseCircle size={22} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;