// src/components/Skills.jsx

import { useEffect, useRef, useState } from "react";

const skillCategories = [
  {
    icon: "🗣️",
    title: "Bahasa",
    color: "bg-sky-100 dark:bg-sky-900/30",
    skills: [
      { name: "Bahasa Indonesia", level: 96 },
      { name: "Bahasa Inggris", level: 90 },
      { name: "Bahasa Arab", level: 90 },
      { name: "Bahasa Jepang", level: 80 },
    ],
  },
  {
    icon: "🌍",
    title: "IPS",
    color: "bg-sky-100 dark:bg-sky-900/30",
    skills: [
      { name: "Sosiologi", level: 94 },
      { name: "Ekonomi", level: 88 },
      { name: "Geografi", level: 90 },
      { name: "Sejarah", level: 92 },
    ],
  },
  {
    icon: "🧠",
    title: "IPA",
    color: "bg-sky-100 dark:bg-sky-900/30",
    skills: [
      { name: "Biologi", level: 92 },
      { name: "Kimia", level: 90 },
      { name: "Fisika", level: 88 },
      { name: "Matematika", level: 93 },
    ],
  },
];

// Progress bar
function SkillBar({ name, level, animate }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-slate-700 dark:text-slate-300">
          {name}
        </span>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {level}%
        </span>
      </div>
      <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-sky-400 dark:bg-sky-500 rounded-full transition-all duration-1000 ease-out"
          style={{ width: animate ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

// Card
function SkillCard({ category, animate }) {
  return (
    <div
      className="
        bg-white dark:bg-slate-800
        border border-slate-100 dark:border-slate-700
        rounded-2xl shadow-sm p-6
        hover:shadow-md transition-shadow duration-300
      "
    >
      <div className="flex items-center gap-3 mb-6">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${category.color}`}
        >
          {category.icon}
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {category.title}
        </h3>
      </div>

      {category.skills.map((skill) => (
        <SkillBar
          key={skill.name}
          name={skill.name}
          level={skill.level}
          animate={animate}
        />
      ))}
    </div>
  );
}

export default function Skills() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="keahlian"
      ref={sectionRef}
      className="
        py-24 px-6
        bg-gradient-to-br from-white via-sky-50 to-sky-100/30
        dark:from-slate-950 dark:via-slate-900 dark:to-sky-950/10
      "
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-sky-500 dark:text-sky-400 tracking-widest uppercase mb-2">
            Keahlian
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Kemampuan Akademis
          </h2>
          <div className="w-16 h-1 bg-sky-500 dark:bg-sky-400 rounded-full mx-auto" />
        </div>

        {/* Grid */}
        <div
          className="
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6
          "
        >
          {skillCategories.map((category, i) => (
            <div
              key={category.title}
              className="transition-all duration-700 ease-out"
              style={{
                opacity: animate ? 1 : 0,
                transform: animate ? "translateY(0)" : "translateY(40px)",
                transitionDelay: `${i * 150}ms`,
              }}
            >
              <SkillCard category={category} animate={animate} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}