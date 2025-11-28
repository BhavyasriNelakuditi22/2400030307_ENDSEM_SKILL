import React from "react";
import { useTheme } from "./ThemeContext";

function StudentPaper() {
  const { theme } = useTheme();

  return (
    <div className={`paper ${theme}`}>
      <h2>Student Paper Component</h2>
      <p>This component also reacts to the global theme!</p>
    </div>
  );
}

export default StudentPaper;
