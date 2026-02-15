import { ButtonTheme } from "./ButtonTheme/Button";

export function Header({ isDarkMode, setIsDarkMode }) {
  return (
    <header className="w-full h-16 flex items-center justify-center gap-6 mb-4">
      <h1 className="p-1 rounded-md text-blue-400 bg-sky-100 border-2 border-blue-400 text-2xl font-bold dark:text-blue-500 dark:bg-gray-700 dark:border-blue-500">
        Front-end Developer Jr
      </h1>
      <ButtonTheme
        isDark={isDarkMode}
        toggleTheme={() => setIsDarkMode(!isDarkMode)}
      />
    </header>
  );
}
