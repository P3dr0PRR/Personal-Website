import pedroImage from "../assets/pedro/Pedro.jpg";

const techStack = [
  { name: "React", color: "bg-blue-500" },
  { name: "Tailwind CSS", color: "bg-teal-500" },
  { name: "TypeScript", color: "bg-blue-600" },
];
export function Pedro({ isDark }) {
  return (
    <section className="relative transition-all w-full flex flex-col items-center justify-center p-4 space-y-4">
      <figure>
        <img
          src={pedroImage}
          alt="Foto de Pedro"
          loading="eager"
          decoding="async"
          className={`relative z-10 w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 ring-2 hover:scale-105 ${isDark ? "shadow-white/40 ring-blue-600 shadow-lg border-blue-600" : "shadow-blue-300 ring-blue-700 shadow-lg border-blue-700"}`}
        />
        <figcaption className="sr-only">Foto de Pedro Paulo</figcaption>
      </figure>
      <article className="flex flex-col items-center justify-center ">
        <p className="text-md font-bold text-gray-400 dark:text-gray-300">
          Hello I'm
        </p>
        <h1 className="text-4xl flex flex-col items-center justify-center  md:text-5xl font-extrabold text-black dark:text-gray-100">
          Pedro <span className="text-blue-500 text-5xl">Paulo</span>
        </h1>
        <div className="flex my-2">
          {techStack.map((tech) => (
            <span
              key={tech.name}
              className={`text-sm text-white px-3 py-1 rounded-full ${tech.color} mx-1 hover:scale-110 transition-transform duration-300`}
            >
              {tech.name}
            </span>
          ))}
        </div>
      </article>
    </section>
  );
}
