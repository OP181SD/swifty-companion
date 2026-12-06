function formatSkills(skills: any[]) {
  const max = Math.max(...skills.map((s: any) => s.level), 1);
  return skills.map((s: any) => ({
    name: s.name,
    level: s.level,
    percent: (s.level / max) * 100,
  }));
}

function formatProjects(projects: any[]) {
  return projects
    .filter((p: any) => p.project) 
    .map((p: any) => ({
      name: p.project.name,
      mark: p.final_mark,
      passed: p["validated?"],
    }));
}

export function formatUser(raw: any) {
  const cursus = raw.cursus_users.find((c: any) => c.cursus_id === 21);

  return {
    login: raw.login,
    email: raw.email,
    image: raw.image ? raw.image.link : null,
    level: cursus ? cursus.level : 0,
    wallet: raw.wallet,
    location: raw.location, 
    skills: formatSkills(cursus ? cursus.skills : []),
    projects: formatProjects(raw.projects_users),
  };
}
