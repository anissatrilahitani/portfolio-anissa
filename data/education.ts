export interface Education {
  id: string
  degree: string
  institution: string
  location: string
  startDate: string
  endDate: string
  description?: string
}

export const education: Education[] = [
  {
    id: 'ucd',
    degree: 'MSc Data & Computational Science',
    institution: 'University College Dublin',
    location: 'Ireland',
    startDate: '2026',
    endDate: 'Present',
    description:
      'Coursework includes statistical analysis and data programming in Python and R.',
  },
  {
    id: 'uin-bandung',
    degree: 'Bachelor of Informatics Engineering',
    institution: 'UIN Sunan Gunung Djati Bandung',
    location: 'Bandung, Indonesia',
    startDate: '2021',
    endDate: '2025',
    description:
      'Final year project: web-based SIBI sign language learning application using YOLOv8.',
  },
]

export const certifications = [
  {
    name: 'Certified International Specialist in Data Engineering (Foundation)',
    issuer: 'PASAS Institute',
    year: '2024',
  },
  {
    name: 'Database Programming with SQL',
    issuer: 'Oracle Academy',
    year: '2023',
  },
  { name: 'Database Design', issuer: 'Oracle Academy', year: '2023' },
  {
    name: 'Introduction to Programming with Python',
    issuer: 'Dicoding',
    year: '2024',
  },
  {
    name: 'Introduction to Machine Learning',
    issuer: 'Dicoding',
    year: '2024',
  },
  { name: 'Data Visualisation', issuer: 'Dicoding', year: '2024' },
  { name: 'Introduction to Networks', issuer: 'Cisco', year: '2023' },
  {
    name: 'Back-End: Designing Applications with Clean Architecture',
    issuer: 'Dicoding',
    year: '2024',
  },
  {
    name: 'Project Management',
    issuer: 'DBS Foundation Coding Camp',
    year: '2024',
  },
]
