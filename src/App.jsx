import { useState, useEffect } from "react";
import { MeetMe } from "./pages/meetMe";

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return <MeetMe isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />;
};

export default App;
