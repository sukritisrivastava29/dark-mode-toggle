import { useState } from 'react'


function App() {
 const [darkMode,setdarkMode]=useState(false);

  return (
    <div
    style={{
      backgroundColor: darkMode ? "#121212" : "#ffffff",
      color: darkMode ? "#ffffff" : "#000000",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      gap: "20px",
    }}
  >
      <h1   
  style={{
    fontSize: "4rem",
fontWeight: "700",
    color: darkMode ? "white" : "black",
  }}
>
  Toggle modes</h1>
 <p>Current Mode: {darkMode? "Dark":"Light"}</p>
    
    <div
  onClick={() => setdarkMode(!darkMode)}
  style={{
    fontFamily: "system-ui",
    width: "80px",
    height: "40px",
    backgroundColor: darkMode ? "#333" : "#ddd",
    borderRadius: "20px",
    position: "relative",
    cursor: "pointer",
    transition: "0.3s",
  }}
>
  <div   
    style={{
      width: "34px",
      height: "34px",   
      backgroundColor: "white",
      borderRadius: "50%",
      position: "absolute",
      top: "3px",
      left: darkMode ? "43px" : "3px",
      transition: "0.3s",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "18px",
    }}
  >
    {darkMode ? "🌙" : "☀️"}
  </div>
</div>
    </div>
  )
}

export default App
