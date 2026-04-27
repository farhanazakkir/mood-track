// import React, { useState } from "react";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { updateMood } from "../services/api";

// function EditMood() {
//   const { state } = useLocation();
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [mood, setMood] = useState(state);

//   const handleUpdate = async () => {
//     await updateMood(id, mood);
//     navigate("/dashboard");
//   };

//   return (
//     <div>
//       <h2>Edit Mood</h2>
//       <input value={mood.mood} onChange={(e)=>setMood({...mood,mood:e.target.value})}/>
//       <input type="date" value={mood.date} onChange={(e)=>setMood({...mood,date:e.target.value})}/>
//       <button onClick={handleUpdate}>Update</button>
//     </div>
//   );
// }

// export default EditMood;
import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { updateMood } from "../services/api";
import { TextField, Button } from "@mui/material";

function EditMood() {
  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();

  const [mood, setMood] = useState(state);

  const handleUpdate = async () => {
    await updateMood(id, mood);
    navigate("/dashboard");
  };

  return (
    
    <div style={{ padding: "20px" }}>
      <h2>Edit Mood</h2>

      <TextField
        value={mood.mood}
        fullWidth
        onChange={(e) => setMood({ ...mood, mood: e.target.value })}
      />

      <br /><br />

      <TextField
        type="date"
        value={mood.date}
        fullWidth
        onChange={(e) => setMood({ ...mood, date: e.target.value })}
      />

      <br /><br />

      <Button variant="contained" onClick={handleUpdate}>
        Update
      </Button>
    </div>
  );
}

export default EditMood;