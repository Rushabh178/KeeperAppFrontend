  import React, { useState, useEffect } from 'react';
  import axios from 'axios';
  import { useAuth } from '../context/AuthContext';
  import './Book.css';

  
  interface BookProps {
  entry: { id: string; date: string; title: string; content: string } | null;
  onSave: (id: string, title: string, content: string, date: string) => void;
  flipToLast: boolean;
}

const Book: React.FC<BookProps> = ({ entry, onSave, flipToLast }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [readOnlyMode, setReadOnlyMode] = useState(true);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (entry) {
      setTitle(entry.title || '');
      setContent(entry.content || '');
    }
  }, [entry]);

  useEffect(() => {
    if (flipToLast) {
      setFlipped(true);
      setTimeout(() => setFlipped(false), 1000);
    }
  }, [flipToLast]);

  if (!entry) {
    return (
      <div className="book-wrapper">
        <div className="book-page">
          <div className="page-content">
            <p>No entry selected. Click "+ New Entry" to begin.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="book-wrapper">
      <div className="book-page">
        <div className={`page-inner ${flipped ? 'flipped' : ''}`}>
          <div className="page-front">
            <div className="page-content">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>{readOnlyMode ? entry.title || 'View Entry' : 'Edit Entry'}</h3>
                <button
                  onClick={() => setReadOnlyMode(!readOnlyMode)}
                  style={{
                    background: '#4b6cb7',
                    color: '#fff',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                  }}
                >
                  {readOnlyMode ? 'Edit' : 'Lock'}
                </button>
              </div>

              <input
                type="text"
                placeholder="Enter Title"
                value={title}
                readOnly={readOnlyMode}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                placeholder="Write your journal content here..."
                value={content}
                readOnly={readOnlyMode}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>

            <div className="page-footer">
              <button
                onClick={() => onSave(entry.id, title, content, entry.date)}
                disabled={readOnlyMode}
                style={{
                  background: '#8e44ad',
                  color: '#fff',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  opacity: readOnlyMode ? 0.6 : 1,
                  cursor: readOnlyMode ? 'not-allowed' : 'pointer',
                }}
              >
                Save Entry
              </button>
            </div>
          </div>

          <div className="page-back">
            <div className="page-content back">
              <h2>Entry Saved</h2>
              <p>Your journal entry was successfully saved.</p>
              <button onClick={() => setFlipped(false)}>Back</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Book;
