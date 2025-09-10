import React, { useState, useRef } from 'react';
import { IoInformationCircleOutline, IoStarOutline, IoShareSocialOutline, IoTrashBinOutline, IoCameraReverseOutline, IoCreateOutline } from 'react-icons/io5';
import { useNotes } from '../context/NotesContext';
import AboutModal from '../components/AboutModal';
import styles from './SettingsPage.module.css';
import defaultIcon from '../assets/icon.png';

const SettingsPage = () => {
  const { userProfile, updateUserProfile, resetApp } = useNotes();
  const [nameModalVisible, setNameModalVisible] = useState(false);
  const [aboutModalVisible, setAboutModalVisible] = useState(false);
  const [name, setName] = useState(userProfile.name);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateUserProfile({ imageUri: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveName = (e) => {
    e.preventDefault();
    if (name.trim()) {
      updateUserProfile({ name: name.trim() });
      setNameModalVisible(false);
    } else {
      alert('Name cannot be empty.');
    }
  };

  const confirmResetApp = () => {
    if (window.confirm('This will permanently delete all notes and profile settings. Are you sure?')) {
      resetApp();
    }
  };
  
  const onShareApp = () => {
    if (navigator.share) {
        navigator.share({
            title: 'NoteTakingApp',
            text: 'Check out this awesome note-taking app!',
            url: window.location.href,
        }).catch(err => console.error("Share failed:", err));
    } else {
        alert("Web Share API is not supported in your browser.");
    }
  }

  return (
    <div className={styles.container}>
      {/* --- This new wrapper groups all the content --- */}
      <div className={styles.contentWrapper}>
        <h1 className={styles.headerTitle}>Settings</h1>

        <div className={styles.accountSection}>
          <div className={styles.avatarContainer}>
            <img
              src={userProfile.imageUri || defaultIcon}
              alt="User Avatar"
              className={styles.accountAvatar}
            />
            <button className={styles.cameraButton} onClick={() => fileInputRef.current.click()}>
              <IoCameraReverseOutline size={18} />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>
          <button className={styles.nameContainer} onClick={() => setNameModalVisible(true)}>
            <span className={styles.accountName}>{userProfile.name}</span>
            <IoCreateOutline size={20} />
          </button>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>General</h2>
          <button className={styles.item} onClick={() => setAboutModalVisible(true)}>
            <IoInformationCircleOutline size={24} /> About this App
          </button>
          <button className={styles.item} onClick={() => alert('Feature coming soon!')}>
            <IoStarOutline size={24} /> Rate the App
          </button>
          <button className={styles.item} onClick={onShareApp}>
            <IoShareSocialOutline size={24} /> Share with Friends
          </button>
        </div>
        
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Danger Zone</h2>
          <button className={`${styles.item} ${styles.dangerItem}`} onClick={confirmResetApp}>
            <IoTrashBinOutline size={24} /> Reset App
          </button>
        </div>
      </div>
      {/* --- End of the new wrapper --- */}


      {nameModalVisible && (
        <div className={styles.modalOverlay}>
          <form className={styles.modalContent} onSubmit={handleSaveName}>
            <h3>Change Your Name</h3>
            <input
              type="text"
              className={styles.textInput}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter new name"
              autoFocus
            />
            <div className={styles.modalActions}>
              <button type="button" className={styles.modalButton} onClick={() => setNameModalVisible(false)}>
                Cancel
              </button>
              <button type="submit" className={`${styles.modalButton} ${styles.saveButton}`}>
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      <AboutModal isVisible={aboutModalVisible} onClose={() => setAboutModalVisible(false)} />
    </div>
  );
};

export default SettingsPage;