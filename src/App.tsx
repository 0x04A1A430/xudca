import React, { useEffect, useState } from "react";
import {
    MdCode,
    MdFlashOn,
    MdMemory,
    MdMusicNote,
    MdSecurity,
    MdTerminal,
} from "react-icons/md";
import { SiDiscord, SiGithub, SiGmail, SiTelegram, SiVk } from "react-icons/si";
import Background from "./components/Background";
import SmoothCursor from "./components/SmoothCursor";
import SmoothScroll from "./components/SmoothScroll";
import ProjectCard from "./components/ProjectCard";
import TechInventory from "./components/TechInventory";
import { PROJECTS } from "./constants";

const App: React.FC = () => {
  const [coreDiscovery, setCoreDiscovery] = useState(0);
  const [activeTask, setActiveTask] = useState("IDLE_LISTENING");
  const [uptime, setUptime] = useState(0);
  const [memUsage, setMemUsage] = useState(124.84);
  const [isHeroHovered, setIsHeroHovered] = useState(false);

  const heroPhrases = [
    "writing efficient code.",
    "breaking security protocols.",
    "optimizing bot logic.",
    "crafting backend tools.",
    "handling complex logic.",
  ];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const handleTyping = () => {
      const currentPhrase = heroPhrases[phraseIndex];
      if (isDeleting) {
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));
        setTypingSpeed(40);
      } else {
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));
        setTypingSpeed(80);
      }

      if (!isDeleting && displayText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 2500);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % heroPhrases.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, typingSpeed]);

  useEffect(() => {
    const discoveryInterval = setInterval(() => {
      setCoreDiscovery((prev) => (prev >= 10 ? 0 : prev + 1));
    }, 2500);

    const taskInterval = setInterval(() => {
      const tasks = [
        "PARSING_DATA",
        "SCANNING_PORTS",
        "COMPILING_RUST",
        "CLEANING_CACHE",
        "RECV_PACKETS",
        "IDLE_WAIT",
      ];
      setActiveTask(tasks[Math.floor(Math.random() * tasks.length)]);
    }, 4000);

    const uptimeInterval = setInterval(() => {
      setUptime((prev) => prev + 1);
    }, 1000);

    // Highly stabilized memory usage
    const memInterval = setInterval(() => {
      setMemUsage((prev) => {
        const delta = Math.random() * 0.04 - 0.02;
        return prev + delta;
      });
    }, 4000);

    return () => {
      clearInterval(discoveryInterval);
      clearInterval(taskInterval);
      clearInterval(uptimeInterval);
      clearInterval(memInterval);
    };
  }, []);

  const formatUptime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const SOCIALS = [
    {
      name: "vkontakte",
      user: "@qsource",
      icon: <SiVk />,
      link: "https://vk.com/qsource",
    },
    {
      name: "telegram",
      user: "@cy6su",
      icon: <SiTelegram />,
      link: "https://t.me/cy6su",
    },
    {
      name: "lolz.live",
      user: "5tyeh",
      icon: <MdSecurity />,
      link: "https://lolz.live/love6",
    },
    { name: "discord", user: "cy7su", icon: <SiDiscord />, link: "#" },
    {
      name: "github",
      user: "cy7su",
      icon: <SiGithub />,
      link: "https://github.com/cy7su",
    },
    {
      name: "gmail",
      user: "cy6su@root",
      icon: <SiGmail />,
      link: "mailto:b8w3rr3t7@gmail.com",
    },
    {
      name: "y.music",
      user: "playlist",
      icon: <MdMusicNote />,
      link: "https://music.yandex.ru/playlists/lk.ef9ac5e5-e412-42b9-ad74-047db947d8fa",
    },
  ];

  return (
    <div className="selection:bg-red-950 selection:text-red-500 pb-4 flex justify-center">
      {/* Mobile cursor blocker */}
      <div
        className="fixed inset-0 z-[9998] md:hidden"
        style={{
          background: 'transparent',
          touchAction: 'manipulation',
          pointerEvents: 'none'
        }}
      />
      <SmoothCursor />
      <SmoothScroll />
      <Background />

      <main className="max-w-6xl mx-auto px-8 py-24 md:py-48 space-y-24 relative">
        <section
          className="relative z-20"
          onMouseEnter={() => setIsHeroHovered(true)}
          onMouseLeave={() => setIsHeroHovered(false)}
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-24">
            <div className="space-y-16">
              <h1 className="text-8xl md:text-[11rem] italic leading-none select-none font-black tracking-tighter cursor-none">
                <span className="nickname-glow">
                  <span className="text-red-700">~/</span>
                  <span className="text-white">cy6su</span>
                </span>
              </h1>

              <div className="max-w-2xl space-y-10 relative">
                <div
                  className={`absolute -left-5 top-0 h-full w-[3px] transition-all duration-1000 ${isHeroHovered ? "bg-red-700 shadow-[0_0_10px_red]" : "bg-white/10"}`}
                />

                <p className="text-4xl md:text-6xl font-black text-neutral-500 leading-tight tracking-tight min-h-[185px]">
                  <span className="text-white">I'm Nikita</span>, <br />
                  <span className="text-red-800 transition-all duration-500">
                    {displayText}
                    <span className="w-2 h-10 md:h-14 bg-red-600 inline-block ml-2 animate-pulse align-middle" />
                  </span>
                </p>

                <div className="space-y-5 max-w-lg">
                  <p className="text-[12px] uppercase tracking-[0.4em] text-neutral-600 font-black flex items-center gap-3">
                    <MdCode className="text-red-900" /> Specifications
                  </p>
                  <p className="text-sm font-black text-neutral-400 leading-relaxed border-l-2 border-red-950/40 pl-6">
                    Focused on high-concurrency bot architectures, system
                    security tools, and low-level optimization. Turning abstract
                    logic into performant hardware-aware solutions.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <a
                    href="https://t.me/cy6su"
                    target="_blank"
                    className="blade-element px-10 group bg-white/[0.01] border border-white/5 hover:border-red-600/50 hover:bg-red-950/20 text-neutral-500 hover:text-white transition-all backdrop-blur-md relative overflow-hidden"
                    style={{ height: "44px" }}
                  >
                    <SiTelegram className="mr-3 text-sm opacity-30 group-hover:opacity-100 transition-all" />{" "}
                    telegram
                  </a>
                  <a
                    href="https://github.com/cy7su"
                    target="_blank"
                    className="blade-element px-10 group bg-white/[0.01] border border-white/5 hover:border-white/20 hover:bg-white/5 text-neutral-500 hover:text-white transition-all backdrop-blur-md relative overflow-hidden"
                    style={{ height: "44px" }}
                  >
                    <SiGithub className="mr-3 text-sm opacity-30 group-hover:opacity-100 transition-all" />{" "}
                    github
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-8 text-[11px] uppercase tracking-[0.25em] pt-8 min-w-[320px]">
              <div className="space-y-8 border-l-2 border-red-900/40 pl-10 bg-gradient-to-br from-red-950/[0.04] to-transparent p-7 relative overflow-hidden">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-red-700 font-black">
                    <MdTerminal className="text-lg" /> <p>Process_Manager</p>
                  </div>
                  <div className="font-mono text-neutral-200 bg-black/60 border border-white/5 p-2.5 text-[11px] animate-pulse whitespace-nowrap overflow-hidden">
                    [SYSTEM]: {activeTask}...
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-neutral-700 font-black">
                      <MdFlashOn /> <p>Uptime</p>
                    </div>
                    <p className="text-neutral-300 font-black font-mono text-xs">
                      {formatUptime(uptime)}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-neutral-700 font-black">
                      <MdMemory /> <p>Mem_Usage</p>
                    </div>
                    <p className="text-neutral-300 font-black font-mono text-xs">
                      {memUsage.toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-neutral-600 flex justify-between items-center text-[11px] font-black">
                    Kernel_Discovery{" "}
                    <span className="text-red-700 font-black">
                      {coreDiscovery * 10}%
                    </span>
                  </p>
                  <div className="flex gap-1.5 h-2 w-full bg-white/[0.02] border border-white/5 p-[2px]">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-full flex-1 transition-all duration-700 ${i < coreDiscovery ? "bg-red-800 shadow-[0_0_10px_red]" : "bg-transparent"}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse shadow-[0_0_12px_red]" />
                  <span className="text-[10px] text-red-900 font-black tracking-widest">
                    SIGNAL_STABLE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-16">
          <div className="flex items-center gap-10">
            <span className="text-[12px] font-black text-red-900 tracking-[0.5em] uppercase">
              01 // Modules
            </span>
            <div className="h-[2px] flex-1 bg-gradient-to-r from-red-900/40 via-white/5 to-transparent" />
          </div>
          <TechInventory />
        </section>

        <section className="space-y-16">
          <div className="flex items-center gap-10">
            <span className="text-[12px] font-black text-red-900 tracking-[0.5em] uppercase">
              02 // Operational
            </span>
            <div className="h-[2px] flex-1 bg-gradient-to-r from-red-900/40 via-white/5 to-transparent" />
          </div>
          <div className="border-t border-white/[0.04]">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section className="space-y-16">
          <div className="flex items-center gap-10">
            <span className="text-[12px] font-black text-red-900 tracking-[0.5em] uppercase">
              03 // Network
            </span>
            <div className="h-[2px] flex-1 bg-gradient-to-r from-red-900/40 via-white/5 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target="_blank"
                className="group relative flex items-center justify-between bg-white/[0.01] border border-white/5 hover:border-red-800/40 hover:bg-red-950/[0.08] transition-all duration-500 p-5 overflow-hidden h-20"
              >
                <div className="absolute right-0 top-0 h-full w-[2px] bg-red-900/40 group-hover:bg-red-600 transition-colors" />
                <div className="z-10 flex flex-col justify-center">
                  <span className="text-[10px] text-neutral-600 uppercase font-black tracking-widest group-hover:text-red-700 transition-colors">
                    {social.name}
                  </span>
                  <span className="text-[12px] text-neutral-400 font-black group-hover:text-white transition-colors truncate">
                    {social.user}
                  </span>
                </div>
                <div className="z-10 flex items-center gap-4">
                  <span className="text-neutral-400 text-2xl opacity-30 group-hover:opacity-100 group-hover:text-red-600 transition-all">
                    {social.icon}
                  </span>
                  <div className="w-2.5 h-2.5 rounded-full border border-red-900/40 group-hover:bg-red-800 transition-all" />
                </div>
              </a>
            ))}
          </div>
        </section>

        <footer className="pt-12 opacity-40 hover:opacity-100 transition-all duration-1000">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12">
            <div className="flex gap-24">
              <div className="space-y-3">
                <p className="text-[11px] uppercase text-neutral-700 tracking-widest font-black">
                  Node
                </p>
                <a
                  href="https://t.me/cy6su"
                  target="_blank"
                  className="text-base font-black text-neutral-500 hover:text-red-700 transition-colors"
                >
                  t.me/cy6su
                </a>
              </div>
            </div>
            <div className="text-[11px] text-right uppercase space-y-3 font-black">
              <p className="text-neutral-500 transition-colors">
                &copy;{" "}
                <a
                  href="https://github.com/0x04A1A430/xudca"
                  target="_blank"
                  className="hover:text-red-900 transition-colors"
                >
                  cy6su/xudca
                </a>{" "}
                // Established.
              </p>
              <div className="flex justify-end gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-8 h-[2px] bg-red-950" />
                ))}
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
