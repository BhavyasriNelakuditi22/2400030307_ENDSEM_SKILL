import React from "react";
import { useTheme } from "./ThemeContext";
import StudentPaper from "./StudentPaper";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <h1>KL Student Paper Portal</h1>

      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <StudentPaper />
    </div>
  );
}

export default App;
