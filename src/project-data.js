export const projects = [
  {
    slug: 'fake-job-post-detection',
    title: 'Fake Job Post Detection System',
    description:
      'ML-powered web app to classify fraudulent job postings with explainable insights.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'Machine Learning'],
    repo: 'https://github.com/Prabhudevah/Final-Year-project',
    demo: undefined,
    images: [],
  },
  {
    slug: 'photography-project',
    title: 'Photography Project',
    description:
      'A minimal photo/video gallery with portrait navigation and lazy loading.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/Prabhudevah/Photography_project',
    demo: undefined,
    images: [],
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    description:
      'A minimal portfolio website to showcase my projects and skills.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React'],
    repo: 'https://github.com/Prabhudevah/Portfolio',
    demo: undefined,
    images: [],
  },
]

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug)
}


