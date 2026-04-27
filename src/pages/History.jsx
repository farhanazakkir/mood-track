import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const History = () => {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('moodHistory') || '[]');
    setHistory(data);
  }, []);

  const deleteMood = (index) => {
    const updated = history.filter((_, i) => i !== index);
    setHistory(updated);
    localStorage.setItem('moodHistory', JSON.stringify(updated));
  };

  const editMood = (index) => {
    navigate('/add', { state: { index } }); // Pass the index to the Add page
  };

  const downloadData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(history));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "mood_history.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div>
      <h2>Mood History</h2>
      <button onClick={downloadData}>Download History (JSON)</button>
      <ul>
        {history.map((item, index) => (
          <li key={index}>
            {item.date} - {item.mood}
            <button onClick={() => editMood(index)}>Edit</button>
            <button onClick={() => deleteMood(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default History;