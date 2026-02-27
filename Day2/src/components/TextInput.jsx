import React, { useState } from 'react';

const TextInput = () => {
  const [text, setText] = useState('');

  const handleChange = (e) => setText(e.target.value);
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    alert(`You typed: ${text}`);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '20px' }}>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Type something..."
        style={{ padding: '5px', marginRight: '10px' }}
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default TextInput;