import { Sun, Moon } from "lucide-react";

export function ButtonTheme({ isDark, toggleTheme }) {
  return (
    <div className=" flex items-center justify-center">
      <button
        onClick={toggleTheme}
        className="relative p-4 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-transparent hover:border-blue-500 hover:scale-125 transition-all duration-300 flex items-center justify-center"
      >
        <Sun
          className={`w-4 h-4 text-yellow-500 absolute transition-all duration-300 ${
            isDark ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
          }`}
        />

        <Moon
          className={`w-4 h-4 text-blue-500 absolute transition-all duration-300 ${
            isDark ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
          }`}
        />
      </button>
    </div>
  );
}
