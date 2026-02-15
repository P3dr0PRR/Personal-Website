import { Header } from "../components/header";
import { Pedro } from "../components/pedro";
import { Links } from "../components/links";
import { Footer } from "../components/footer";

export function MeetMe({ isDarkMode, setIsDarkMode }) {
  return (
    <main
      className="min-h-screen bg-gray-200 dark:bg-gray-900 justify-between flex flex-col"
      isDarkMode={isDarkMode}
      setIsDarkMode={setIsDarkMode}
    >
      <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Pedro isDark={isDarkMode} />
      <Links isDark={isDarkMode} />
      <Footer isDark={isDarkMode} />
    </main>
  );
}
