
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";
import { Button } from "flowbite-react";


function Landing() {
  const navigate = useNavigate();

  return (
    <section>
 <div className="landing-container">
      
     

      {/* Hero Section */}
      <div className="hero">
        <h1>Track Your Mood Daily</h1>
        <p>
          Understand your emotions, improve your mental health, and stay happy 💙
        </p>

        <Button 
          className="get-started"
          onClick={() => navigate("/register")}
        >
          Get Started
        </Button>
      </div>
    </div>
    </section>
   
  
    
  );
}

export default Landing;



