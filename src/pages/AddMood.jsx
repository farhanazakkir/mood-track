




import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Divider
} from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import DownloadIcon from '@mui/icons-material/Download';

export default function AddMood() {
  const [mood, setMood] = useState("");
  const [date, setDate] = useState("");
  const [history, setHistory] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("moodHistory") || "[]");
    setHistory(savedData);
  }, []);

  
  const handleSubmit = () => {
    if (!mood || !date) {
      alert("Please select both mood and date!");
      return;
    }

    let updatedHistory = [...history];

    if (editIndex !== null) {
    
      updatedHistory[editIndex] = { mood, date };
      setEditIndex(null);
    } else {
     
      updatedHistory.push({ mood, date });
    }

    setHistory(updatedHistory);
    localStorage.setItem("moodHistory", JSON.stringify(updatedHistory));
    
   
    setMood("");
    setDate("");
  };

  
  const handleDelete = (index) => {
    const filtered = history.filter((_, i) => i !== index);
    setHistory(filtered);
    localStorage.setItem("moodHistory", JSON.stringify(filtered));
  };

 
  const handleEdit = (index) => {
    setMood(history[index].mood);
    setDate(history[index].date);
    setEditIndex(index);
  };

  
  const downloadHistory = () => {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mood-history.json";
    a.click();
  };

  return (
    <Box sx={{ maxWidth: 500, margin: "auto", mt: 5, p: 2 }}>
     
      <Box
        sx={{
          padding: 4,
          boxShadow: 3,
          borderRadius: 3,
          backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
          bgcolor: "white"
        }}
      >
        <Typography variant="h5" mb={3}>
          {editIndex !== null ? "Edit Mood" : "Add Mood"}
        </Typography>

        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>Select Mood</InputLabel>
          <Select
            value={mood}
            label="Select Mood"
            onChange={(e) => setMood(e.target.value)}
          >
            <MenuItem value="Happy 😊">Happy 😊</MenuItem>
            <MenuItem value="Sad 😢">Sad 😢</MenuItem>
            <MenuItem value="Angry 😡">Angry 😡</MenuItem>
            <MenuItem value="funny 🤣">Funny🤣</MenuItem>
                <MenuItem value="love❤️ ">Love❤️</MenuItem>
          </Select>
        </FormControl>

        <TextField
          fullWidth
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          sx={{ mb: 3 }}
          InputLabelProps={{ shrink: true }}
        />

        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          color={editIndex !== null ? "secondary" : "primary"}
        >
          {editIndex !== null ? "UPDATE" : "SAVE"}
        </Button>
      </Box>

     
      {history.length > 0 && (
        <Box sx={{ mt: 5, p: 2, boxShadow: 1, borderRadius: 2, bgcolor: "#f9f9f9" }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6">History</Typography>
            <Button startIcon={<DownloadIcon />} onClick={downloadHistory} size="small">
              Download
            </Button>
          </Box>
          <Divider />
          <List>
            {history.map((item, index) => (
              <ListItem
                key={index}
                secondaryAction={
                  <Box>
                    <IconButton onClick={() => handleEdit(index)} color="primary">
                      <EditIcon />
                    </IconButton>
                    <IconButton onClick={() => handleDelete(index)} color="error">
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                }
              >
                <ListItemText primary={item.mood} secondary={item.date} />
              </ListItem>
            ))}
          </List>
        </Box>
      )}
    </Box>
  );
}