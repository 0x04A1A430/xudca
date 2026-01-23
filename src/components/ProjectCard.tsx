import React, { useState, useEffect, useRef } from "react";
import { Project } from "../types";
import { SiGithub, SiTelegram, SiWebflow } from "react-icons/si";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isHovered || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Ensure canvas covers the full parent element
    const parent = canvas.parentElement;
    if (parent) {
      canvas.width = parent.offsetWidth;
      canvas.height = parent.offsetHeight;
    } else {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    const chars = "0123456789$#@%!&*".split("");
    const fontSize = 12;
    const columns = Math.ceil(canvas.width / fontSize);
    const drops: number[] = [];

    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * -30;
    }

    let animationFrameId: number;

    const draw = () => {
      // Much lower alpha (0.05 instead of 0.08) for longer, more visible trails
      ctx.fillStyle = "rgba(1, 1, 1, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "rgba(185, 28, 28, 0.4)";
      ctx.font = `700 ${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.985) {
          drops[i] = 0;
        }
        drops[i] += 0.25;
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isHovered]);

  const getIcon = () => {
    if (project.link?.includes("github.com")) return <SiGithub />;
    if (project.link?.includes("t.me")) return <SiTelegram />;
    return <SiWebflow />;
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
      className="group relative w-full border-b border-white/[0.02] transition-all duration-500 py-10 px-6 overflow-hidden"
      data-hovered={isHovered}
    >
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${isHovered ? "opacity-100" : "opacity-0"}`}
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10 transition-transform duration-500 group-hover:translate-x-2">
        <div className="flex items-center gap-8 flex-1">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-4">
              <h3 className="text-[13px] font-black tracking-[0.2em] text-neutral-500 group-hover:text-red-600 transition-all duration-300 uppercase">
                {project.name}
              </h3>
              <div className="flex gap-2">
                {project.languages.map((l) => (
                  <span
                    key={l}
                    className="text-[8px] text-neutral-800 group-hover:text-red-900 transition-colors uppercase tracking-[0.25em] font-black"
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-[12px] text-neutral-600 group-hover:text-neutral-300 transition-colors duration-500 font-bold max-w-2xl leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              className="blade-element w-36 bg-white/[0.01] hover:bg-red-950/40 border border-white/[0.04] hover:border-red-600/50 text-neutral-600 hover:text-white transition-all backdrop-blur-md group/btn"
              style={{ height: "32px" }}
            >
              <span className="mr-3 opacity-20 group-hover/btn:opacity-100 group-hover/btn:scale-110 transition-all">
                {getIcon()}
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest">
                {project.link.includes("github")
                  ? "repo"
                  : project.link.includes("t.me")
                    ? "bot"
                    : "site"}
              </span>
            </a>
          )}
        </div>
      </div>

      <div className="absolute left-0 top-0 h-full w-[3px] bg-red-950/0 group-hover:bg-red-600/40 transition-all duration-700" />
    </div>
  );
};

export default ProjectCard;
