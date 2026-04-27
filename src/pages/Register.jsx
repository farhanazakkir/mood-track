import { Button, Card, TextField } from '@mui/material'
import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Link, useNavigate } from 'react-router-dom';




function Register() {

  const [username, setUsername] = React.useState('')
  const [email, setEmail] = React. useState('')
  const [password, setPassword] = React. useState('')

  
  const navigate =useNavigate()


  const handleRegister = () => {

   
    if (!username||!email||!password) {
      alert("Please fill all fields")
      return
    }
    const user = {
    username,
    email,
    password
  }
  localStorage.setItem("user", JSON.stringify(user))
       alert("Registration Successful")
      navigate('/login')
    }
    

  return (
    <div>
      <img src="" alt="" />
      <div>
        <h1 style={{ textAlign: 'center', color: 'white' }}>Register</h1>
        <Box
      sx={{
        display: 'flex',
        justifyContent:'center',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: 350,
          height: 350,
        },
      }}
    >
      
      <Paper elevation={6}
      sx={{
            width: 400,
            p: 4,
            borderRadius: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 3
          }}
      >
        <TextField  onChange={(e) => setUsername(e.target.value)} label="Username" variant="outlined" fullWidth />
          <TextField  onChange={(e) => setEmail(e.target.value)} label="Email" type="email" variant="outlined" fullWidth />
          <TextField  onChange={(e) => setPassword(e.target.value)} label="Password" type="password" variant="outlined" fullWidth />
          <Button onClick={handleRegister} size='small' variant='contained'sx={{backgroundColor:'#82465c'}}>
            Register
          </Button>
          <span> Already have an account?<a href="/login">LOGIN</a></span>

      </Paper>
      
    </Box>
      </div>
    </div>
  )
}

export default Register