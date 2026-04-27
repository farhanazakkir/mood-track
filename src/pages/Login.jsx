// import { Button, Card, TextField } from '@mui/material'
// import React from 'react'
// import Box from '@mui/material/Box';
// import Paper from '@mui/material/Paper';
// import { useNavigate } from 'react-router-dom';


// function Login() {
//   const [email, setEmail] = React.useState('')
//   const [password, setPassword] = React.useState('')

//   const navigate =useNavigate()
//   const handleLogin = () => {

//     if (!email || !password) {
//       alert("Please fill all fields")
//       return
//     }
//     const storedUser=JSON.parse(localStorage.getItem("user"))

//     if (!storedUser) {
//       alert("User not found ")
//       return
//     }
//     if (storedUser.email===email && storedUser.password===password) {
//       alert("Login Successful ")
//       navigate('/coursepage')
//     }
//   }
//     return (
//       <div>
//         <div>
//           <h1 style={{ textAlign: 'center', color: 'white' }}>Login</h1>
//           <Box
//             sx={{
//               display: 'flex',
//               justifyContent: 'center',
//               flexWrap: 'wrap',
//               '& > :not(style)': {
//                 m: 1,
//                 width: 350,
//                 height: 350,
//               },
//             }}
//           >

//             <Paper elevation={6}
//               sx={{width: 400,
//                 width: 400,p: 4, borderRadius: 3,display: 'flex',flexDirection: 'column',gap: 3   }}
//             >
//               <TextField onChange={(e) => setEmail(e.target.value)} label="Email" type="email" variant="outlined" fullWidth />
//               <TextField onChange={(e) => setPassword(e.target.value)} label="Password" type="password" variant="outlined" fullWidth />
//               <Button onClick={handleLogin} size='small' variant='contained' sx={{ backgroundColor: '#82465c' }}>
//                 Login
//               </Button>
//               <span> Don't have an account?<a href="/register">REGISTER</a></span>

//             </Paper>

//           </Box>
//         </div>

//       </div>
//     )
//   }

//   export default Login
import { Button, Card, TextField } from '@mui/material'
import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { useNavigate } from 'react-router-dom';


function Login() {
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')

  const navigate =useNavigate()
  const handleLogin = () => {

    if (!email || !password) {
      alert("Please fill all fields")
      return
    }
    const storedUser=JSON.parse(localStorage.getItem("user"))

    if (!storedUser) {
      alert("User not found ")
      return
    }
    if (storedUser.email===email && storedUser.password===password) {
      alert("Login Successful ")
      navigate('/dashboard')
    }
  }
    return (
      <div>
        <div>
          <h1 style={{ textAlign: 'center', color: 'white' }}>Login</h1>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              '& > :not(style)': {
                m: 1,
                width: 350,
                height: 350,
              },
            }}
          >

            <Paper elevation={6}
              sx={{width: 400,
                width: 400,p: 4, borderRadius: 3,display: 'flex',flexDirection: 'column',gap: 3   }}
            >
              <TextField onChange={(e) => setEmail(e.target.value)} label="Email" type="email" variant="outlined" fullWidth />
              <TextField onChange={(e) => setPassword(e.target.value)} label="Password" type="password" variant="outlined" fullWidth />
              <Button onClick={handleLogin} size='small' variant='contained' sx={{ backgroundColor: '#82465c' }}>
                Login
              </Button>
              <span> Don't have an account?<a href="/register">REGISTER</a></span>

            </Paper>

          </Box>
        </div>

      </div>
    )
  }

  export default Login