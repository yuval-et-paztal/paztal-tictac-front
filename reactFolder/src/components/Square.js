import React from 'react';

const Square = ({ value, onClick }) => {
  return (
    <button className="square" onClick={onClick} style={{ width: '60px', height: '60px', fontSize: '24px' }}>
      {value}
    </button>
  );
};

export default Square;