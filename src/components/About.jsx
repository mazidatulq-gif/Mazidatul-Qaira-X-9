// src/components/About.jsx

import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { PiBookOpenTextBold } from "react-icons/pi";
import { TbMedal, TbPencil, TbRocket } from "react-icons/tb";

const stats = [
  {
    icon: <PiBookOpenTextBold size={28} />,
    value: "100+",
    label: "Tugas Selesai",
  },
  { icon: <TbMedal size={28} />, value: "5+", label: "Juara Kelas" },
  { icon: <TbPencil size={28} />, value: "50+", label: "Tinta Pulpen" },
  { icon: <TbRocket size={28} />, value: "9+", label: "Pengalaman Belajar" },
];

export default function About() {
  const [open, setOpen] = useState(false);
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
      { threshold: 0.15 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const fadeUp = (delay = 0) => ({
    opacity: animate ? 1 : 0,
    transform: animate ? "translateY(0)" : "translateY(30px)",
    transition: `opacity 0.7s ease-out ${delay}ms, transform 0.7s ease-out ${delay}ms`,
  });

  const fadeLeft = (delay = 0) => ({
    opacity: animate ? 1 : 0,
    transform: animate ? "translateX(0)" : "translateX(-50px)",
    transition: `opacity 0.8s ease-out ${delay}ms, transform 0.8s ease-out ${delay}ms`,
  });

  const fadeRight = (delay = 0) => ({
    opacity: animate ? 1 : 0,
    transform: animate ? "translateX(0)" : "translateX(50px)",
    transition: `opacity 0.8s ease-out ${delay}ms, transform 0.8s ease-out ${delay}ms`,
  });

  return (
    <section
      id="tentang"
      ref={sectionRef}
      className="
        py-24 px-6
        bg-gradient-to-br from-sky-50 via-white to-sky-100/40
        dark:from-slate-950 dark:via-slate-900 dark:to-sky-950/20
      "
    >
      <div className="max-w-6xl mx-auto">
        {/* ── Header ── */}
        <div className="text-center mb-14" style={fadeUp(100)}>
          <p className="text-sm font-semibold text-sky-500 dark:text-sky-400 tracking-widest uppercase mb-2">
            Tentang Saya
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Mengenal Lebih Dekat
          </h2>
          <div className="w-16 h-1 bg-sky-500 dark:bg-sky-400 rounded-full mx-auto" />
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* LEFT */}
          <div
            className="w-full md:w-[45%] flex-shrink-0"
            style={fadeLeft(250)}
          >
            <div
              className="
              relative rounded-2xl overflow-visible
              bg-sky-100 dark:bg-sky-900/30
              min-h-[420px] flex items-center justify-center
            "
            >
              <img
                src="/images/girl-browsing-social-media.png"
                alt="Ilustrasi"
                className="w-52 sm:w-64 object-contain drop-shadow-lg"
                onError={(e) => {
                  e.target.src =
                    "https://placehold.co/300x300/e0f2fe/0284c7?text=Ilustrasi";
                }}
              />

              <div
                className="
                  absolute -bottom-4 right-6
                  bg-white dark:bg-slate-800
                  border border-slate-100 dark:border-slate-700
                  rounded-xl px-5 py-3 shadow-lg
                "
                style={fadeUp(600)}
              >
                <p className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                  9+ Tahun
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pengalaman Belajar
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div
            className="w-full md:flex-1 flex flex-col gap-4 md:mt-0 mt-8"
            style={fadeRight(300)}
          >
            <div
              className="
              bg-white dark:bg-slate-800
              border border-slate-100 dark:border-slate-700
              rounded-2xl shadow-sm overflow-hidden
            "
            >
              <button
                onClick={() => setOpen(!open)}
                className="
                  w-full flex items-center justify-between
                  px-6 py-5 text-left
                  hover:bg-slate-50 dark:hover:bg-slate-700/50
                  transition-colors duration-200
                "
              >
                <span className="text-xl font-bold text-slate-900 dark:text-white">
                  Deskripsi
                </span>
                <span className="text-sky-500 dark:text-sky-400">
                  {open ? (
                    <FiChevronUp size={22} />
                  ) : (
                    <FiChevronDown size={22} />
                  )}
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
              >
                <div className="px-6 pb-6 flex flex-col gap-3">
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    Perkenalkan nama saya Mazidatul Qaira,biasa di panggil Qaira, saya lahir di
                    Banda Aceh pada tanggal 2 Juni 2010, saya sedang menempuh
                    jenjang pendidikan kelas 10 di Man 1 Banda Aceh, sekarang
                    ini saya tinggal di daerah Ajun lebih tepatnya di Kota
                    Aceh Besar
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    Saya adalah seorang pelajar yang rajin dan suka belajar,walau terkadang saya suka lalai dengan hp.Saya selalu berusaha mengerjakan tugas dengan baik dan tepat waktu.Saya juga yang tidak gampang menyerah ketika menghadapi kesulitan.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="
                    bg-white dark:bg-slate-800
                    border border-slate-100 dark:border-slate-700
                    rounded-2xl shadow-sm p-6
                    flex flex-col items-center justify-center gap-2
                    hover:shadow-md transition-shadow duration-200
                  "
                  style={{
                    opacity: animate ? 1 : 0,
                    transform: animate ? "translateY(0)" : "translateY(30px)",
                    transition: `opacity 0.6s ease-out ${450 + i * 100}ms, transform 0.6s ease-out ${450 + i * 100}ms`,
                  }}
                >
                  <span className="text-sky-500 dark:text-sky-400">
                    {stat.icon}
                  </span>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}