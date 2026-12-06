export type Skill = {
  name: string;
  level: number;
  percent: number;
};

export type Project = {
  name: string;
  mark: number | null;
  passed: boolean | null; 
};

export type User = {
  login: string;
  email: string;
  image: string | null;
  level: number;
  wallet: number;
  location: string | null;
  skills: Skill[];
  projects: Project[];
};
