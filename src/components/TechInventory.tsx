import React from "react";
import { SKILLS } from "../constants";

const TechInventory: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {SKILLS.map((skill, i) => (
        <div
          key={skill.name}
          className="group relative flex flex-col gap-4 border border-white/[0.05] bg-white/[0.01] p-5 hover:border-red-800/40 hover:bg-red-950/[0.03] transition-all duration-500"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl text-neutral-800 group-hover:text-red-700 transition-colors">
                {skill.icon}
              </span>
              <span className="text-[11px] font-black text-neutral-500 group-hover:text-white tracking-widest uppercase">
                {skill.name}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1 h-1 rounded-full bg-red-600 animate-pulse" />
              <span className="text-[8px] text-neutral-800 font-black">
                ACTIVE
              </span>
            </div>
          </div>

          {/* Load Meter */}
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-[8px] text-neutral-700 uppercase font-black tracking-widest">
                Stability
              </span>
              <span className="text-[10px] font-mono text-neutral-500 group-hover:text-red-600 transition-colors">
                {skill.level}%
              </span>
            </div>
            <div className="h-[3px] w-full bg-white/[0.02] overflow-hidden">
              <div
                className="h-full bg-red-900 group-hover:bg-red-600 transition-all duration-1000 shadow-[0_0_5px_red]"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>

          {/* Subtext */}
          <div className="flex justify-between items-center pt-1 border-t border-white/[0.03]">
            <span className="text-[7px] text-neutral-800 font-black uppercase">
              Core_Unit_{i.toString().padStart(2, "0")}
            </span>
            <span className="text-[7px] text-neutral-800 font-black uppercase">
              Optimized
            </span>
          </div>

          {/* Corner Decor */}
          <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/0 group-hover:border-red-900/40 transition-all" />
        </div>
      ))}
    </div>
  );
};

export default TechInventory;
