import React from 'react';

export const Input = ({ label, errorMessage, id, name, ...props }) => {
  const inputId = id || name;

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      width: '100%', 
      marginBottom: '1rem',
      gap: '4px' 
    }}>
      {label && (
        <label 
          htmlFor={inputId} 
          style={{ 
            textAlign: 'left',
            fontWeight: '600',
            fontSize: '14px',
            color: 'inherit'
          }}
        >
          {label}
        </label>
      )}
      
      <input
        id={inputId}
        name={name}
        {...props}
        style={{
          width: '100%',
          padding: '10px 12px',
          borderRadius: '6px',
          border: errorMessage ? '2px solid #ef4444' : '1px solid #d1d5db',
          backgroundColor: 'transparent',
          color: 'inherit',
          outline: 'none',
          boxSizing: 'border-box'
        }}
      />

      {errorMessage && (
        <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px', textAlign: 'left' }}>
          {errorMessage}
        </p>
      )}
    </div>
  );
};