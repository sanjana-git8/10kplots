export const projects = [];

export const getProjectBySlug = (slug) => projects.find((project) => project.slug === slug);
