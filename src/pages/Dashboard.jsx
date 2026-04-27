// import React, { useEffect, useState } from "react";
// import { getMoods, deleteMood } from "../services/api";
// import { useNavigate } from "react-router-dom";

// function Dashboard() {
//   const [moods, setMoods] = useState([]);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   const fetchData = async () => {
//     const res = await getMoods();
//     setMoods(res.data);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleDelete = async (id) => {
//     await deleteMood(id);
//     fetchData();
//   };

//   const filtered = moods.filter(
//     (m) => m.mood.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div>
//       <h2>Dashboard</h2>

//       <input placeholder="Search mood" onChange={(e)=>setSearch(e.target.value)}/>

//       <button onClick={()=>navigate("/add")}>Add Mood</button>

//       {filtered.map((m) => (
//         <div key={m.id}>
//           <h4>{m.mood}</h4>
//           <p>{m.date}</p>
//           <button onClick={()=>navigate(`/edit/${m.id}`,{state:m})}>Edit</button>
//           <button onClick={()=>handleDelete(m.id)}>Delete</button>
//         </div>
//       ))}
//     </div>
//   );
// }






// // export default Dashboard;
// import React, { useEffect, useState } from "react";
// import { getMoods, deleteMood } from "../services/api";
// import { useNavigate } from "react-router-dom";
// import { Card, CardContent, Typography, Button, TextField } from "@mui/material";
// import jsPDF from "jspdf";

// function Dashboard() {
//   const [moods, setMoods] = useState([]);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   const fetchData = async () => {
//     const res = await getMoods();
//     setMoods(res.data);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleDelete = async (id) => {
//     await deleteMood(id);
//     fetchData();
//   };

//   const getEmoji = (mood) => {
//     switch (mood.toLowerCase()) {
//       case "happy": return "😊";
//       case "sad": return "😢";
//       case "angry": return "😡";
//       default: return "🙂";
//     }
//   };

//   const handleLogout = () => {
//     sessionStorage.clear();
//     navigate("/");
//   };

//   const filtered = moods.filter((m) =>
//     m.mood.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Mood Dashboard</h2>

//       <Button variant="contained" color="error" onClick={handleLogout}>
//         Logout
//       </Button>

//       <br /><br />

//       <TextField
//         label="Search Mood"
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <br /><br />

//       <Button variant="contained" onClick={() => navigate("/add")}>
//         Add Mood
//       </Button>

//       <br /><br />

//       {filtered.map((m) => (
//         <Card key={m.id} style={{ marginBottom: "15px" }}>
//           <CardContent>
//             <Typography variant="h5">
//               {getEmoji(m.mood)} {m.mood}
//             </Typography>
//             <Typography>{m.date}</Typography>

//             <Button onClick={() => navigate(`/edit/${m.id}`, { state: m })}>
//               Edit
//             </Button>

//             <Button color="error" onClick={() => handleDelete(m.id)}>
//               Delete
//             </Button>
//           </CardContent>
//         </Card>
//       ))}
      
//     </div>
//   );
// }

// export default Dashboard;






















import React, { useEffect, useState } from "react";
import { getMoods, deleteMood } from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Box
} from "@mui/material";

function Dashboard() {
  const [moods, setMoods] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchData = async () => {
    const res = await getMoods();
    setMoods(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    await deleteMood(id);
    fetchData();
  };

  const getEmoji = (mood) => {
    const m = mood?.toLowerCase();
    if (m.includes("happy")) return "😊";
    if (m.includes("sad")) return "😢";
    if (m.includes("angry")) return "😡";
    if (m.includes("funny")) return "🤣";
    if (m.includes("love")) return "❤️";
    return "🙂";
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  // 🔍 Search
  const filtered = moods.filter((m) =>
    m.mood?.toLowerCase().includes(search.toLowerCase())
  );

  // 📅 Sort latest first
  const sorted = [...filtered].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  
  const stats = {
    total: moods.length,
    happy: moods.filter(m => m.mood?.toLowerCase().includes("happy")).length,
    sad: moods.filter(m => m.mood?.toLowerCase().includes("sad")).length,
    angry: moods.filter(m => m.mood?.toLowerCase().includes("angry")).length
  };


  const latestMood = sorted[0];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506784983877-45594efa4cbe')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 700,
          bgcolor: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(12px)",
          borderRadius: 4,
          p: 4,
          boxShadow: 6,
          color: "white"
        }}
      >
       
        <Typography variant="h4" align="center" mb={1}>
          Mood Dashboard
        </Typography>

        <Typography align="center" mb={3}>
          Track and understand your emotions 💙
        </Typography>

        
        <Box display="flex" justifyContent="space-around" mb={3}>
          <Typography>📊 Total: {stats.total}</Typography>
          <Typography>😊 {stats.happy}</Typography>
          <Typography>😢 {stats.sad}</Typography>
          <Typography>😡 {stats.angry}</Typography>
        </Box>

        
        {latestMood && (
          <Box
            sx={{
              mb: 3,
              p: 2,
              borderRadius: 3,
              background: "rgba(255,255,255,0.25)",
              textAlign: "center"
            }}
          >
            <Typography variant="h6">Latest Mood</Typography>
            <Typography>
              {getEmoji(latestMood.mood)} {latestMood.mood}
            </Typography>
            <Typography variant="body2">
              {latestMood.date}
            </Typography>
          </Box>
        )}

       
        <Box display="flex" justifyContent="space-between" mb={3}>
          <Button variant="contained" color="error" onClick={handleLogout}>
            Logout
          </Button>

          <Button variant="contained" onClick={() => navigate("/add")}>
            Add Mood
          </Button>
        </Box>

        
        <TextField
          fullWidth
          label="Search Mood"
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 3, bgcolor: "white", borderRadius: 2 }}
        />

       
        {sorted.length > 0 ? (
          sorted.map((m) => (
            <Card
              key={m.id}
              sx={{
                mb: 2,
                borderRadius: 3,
                background: "rgba(255,255,255,0.9)",
                "&:hover": { transform: "scale(1.02)" }
              }}
            >
              <CardContent>
                <Typography variant="h6">
                  {getEmoji(m.mood)} {m.mood}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  {m.date}
                </Typography>

                <Box mt={2} display="flex" gap={1}>
                  <Button
                    variant="outlined"
                    onClick={() =>
                      navigate(`/edit/${m.id}`, { state: m })
                    }
                  >
                    Edit
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleDelete(m.id)}
                  >
                    Delete
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))
        ) : (
          <Typography align="center" mt={3}>
            No moods found 😔
          </Typography>
        )}
      </Box>
    </Box>
  );
}

export default Dashboard;

















