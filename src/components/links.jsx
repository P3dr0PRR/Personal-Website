import { Linkedin, Github, BriefcaseBusiness } from "lucide-react";

const links = [
  {
    name: "Portfolio",
    url: "https://portifolioen-eight.vercel.app/",
    icon: BriefcaseBusiness,
  },
  {
    name: "GitHub",
    url: "https://github.com/P3dr0PRR",
    icon: Github,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/pedrocadev/",
    icon: Linkedin,
  },
];

export function Links({ isDark }) {
  return (
    <section className="flex flex-col items-center justify-center gap-6 mt-4">
      {links.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-xl font-medium p-2 px-4 rounded-md hover:scale-105 transition-transform duration-300 border-2 border-l-4 border-transparent hover:border-blue-500 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300 flex items-center gap-2`}
        >
          <link.icon className="w-5 h-5" />
          {link.name}
        </a>
      ))}
    </section>
  );
}
