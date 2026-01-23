export interface Project {
  id: string;
  name: string;
  description: string;
  languages: string[];
  link?: string;
  type: "web" | "bot" | "tool";
}

export interface Skill {
  name: string;
  icon: string;
  color: string;
}
