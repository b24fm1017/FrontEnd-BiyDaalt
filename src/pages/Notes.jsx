// src/pages/Notes.jsx
import { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ title: '', body: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=6')
      .then(res => res.json())
      .then(data => setNotes(data));
  }, []);

  const handleAddNote = async (e) => {
    e.preventDefault();
    let tempErrors = {};
    
    if (!formData.title) tempErrors.title = "Гарчиг заавал байх ёстой";
    if (formData.body.length < 10) tempErrors.body = "Агуулга дор хаяж 10 тэмдэгт байх ёстой";

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    setLoading(true);
    const newNote = { ...formData, id: Date.now() };
    setNotes([newNote, ...notes]);
    setFormData({ title: '', body: '' });
    setErrors({});

    await fetch('https://jsonplaceholder.typicode.com/posts', { method: 'POST' });
    setLoading(false);
  };

  // Текст бичих талбарын (textarea) загвар
  const textareaStyle = {
    width: '100%',
    padding: '12px 15px',
    fontSize: '16px',
    borderRadius: '10px',
    border: errors.body ? '2px solid #ef4444' : '1px solid var(--border-color, #d1d5db)',
    backgroundColor: 'var(--bg-color, #fff)',
    color: 'var(--text-color, #000)',
    outline: 'none',
    minHeight: '120px',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
    display: 'block'
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'left', marginBottom: '24px', fontSize: '28px' }}>Notes</h1>
      
      {/* Тэмдэглэл нэмэх хэсэг */}
      <Card style={{ marginBottom: '40px' }}>
        <form onSubmit={handleAddNote} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Input 
            label="Note Title" 
            placeholder="Гарчиг бичих..."
            value={formData.title} 
            onChange={(e) => setFormData({...formData, title: e.target.value})} 
            errorMessage={errors.title}
          />
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
            <label style={{ fontWeight: '600', fontSize: '14px' }}>Body</label>
            <textarea 
              style={textareaStyle}
              placeholder="Тэмдэглэлээ энд бичнэ үү..."
              value={formData.body}
              onChange={(e) => setFormData({...formData, body: e.target.value})}
              onFocus={(e) => e.target.style.borderColor = 'var(--primary-color)'}
              onBlur={(e) => e.target.style.borderColor = errors.body ? '#ef4444' : 'var(--border-color)'}
            />
            {errors.body && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.body}</span>}
          </div>

          <div style={{ textAlign: 'left', marginTop: '10px' }}>
            <Button type="submit" disabled={loading}>
              {loading ? 'Хадгалж байна...' : 'Add Note'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Тэмдэглэлийн жагсаалт (Grid) */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '20px' 
      }}>
        {notes.map(note => (
          <Card key={note.id} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
            <div>
              <h3 style={{ 
                fontSize: '18px', 
                fontWeight: '700', 
                marginBottom: '12px', 
                borderBottom: '1px solid var(--border-color)',
                paddingBottom: '8px',
                textAlign: 'left'
              }}>
                {note.title}
              </h3>
              <p style={{ 
                fontSize: '14px', 
                lineHeight: '1.6', 
                color: 'var(--text-color)', 
                opacity: '0.8',
                textAlign: 'left',
                display: '-webkit-box',
                WebkitLineClamp: '4',
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}>
                {note.body}
              </p>
            </div>
            
            <div style={{ marginTop: '20px', textAlign: 'left' }}>
              <button 
                onClick={() => setNotes(notes.filter(n => n.id !== note.id))}
                style={{ 
                  color: '#ef4444', 
                  background: 'none', 
                  border: 'none', 
                  fontSize: '13px', 
                  fontWeight: '600', 
                  cursor: 'pointer',
                  padding: '0',
                  textDecoration: 'underline'
                }}
              >
                Delete Note
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Notes;