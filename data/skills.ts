export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Data'
  | 'Frontend'
  | 'Backend'
  | 'Databases and messaging'
  | 'Machine learning'
  | 'Tools'

export interface Skill {
  name: string
  category: SkillCategory
  logoKey: string
}

export const skillGroups = [
  {
    name: 'Programming',
    items: ['Python', 'R', 'SQL', 'PHP', 'JavaScript', 'TypeScript', 'Go', 'HTML'],
  },
  {
    name: 'Data',
    items: [
      'pandas',
      'NumPy',
      'Excel',
      'data cleaning',
      'data visualisation',
      'dplyr',
      'ggplot2',
      'ggridges',
      'purrr',
      'readr',
      'readxl',
      'lubridate',
      'DuckDB',
      'Matplotlib',
      'Seaborn',
      'Power BI',
      'Tableau',
    ],
  },
  {
    name: 'Frontend',
    items: ['React.js', 'Next.js', 'Astro', 'Tailwind CSS', 'Ant Design', 'Vite'],
  },
  {
    name: 'Backend',
    items: [
      'Gin',
      'NestJS',
      'Express.js',
      'Laravel',
      'Flask',
      'FastAPI',
      'Streamlit',
      'Prisma',
      'WordPress',
    ],
  },
  {
    name: 'Databases and messaging',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka', 'RabbitMQ'],
  },
  {
    name: 'Machine learning',
    items: [
      'scikit-learn',
      'SHAP',
      'YOLOv8',
      'PyTorch',
      'OpenCV',
      'TensorFlow Lite',
      'sentence-transformers',
    ],
  },
  {
    name: 'Tools',
    items: [
      'Docker',
      'Git',
      'Nginx',
      'Caddy',
      'Tableau Public',
      'Google Colab',
      'Microsoft Word',
      'Excel',
      'PowerPoint',
    ],
  },
]

const allSkillsData: Skill[] = skillGroups.flatMap((group) =>
  group.items.map((name) => ({
    name,
    category: group.name as SkillCategory,
    logoKey: name.toLowerCase().replace(/\s+/g, ''),
  })),
)

export const skills: Record<SkillCategory, Skill[]> = {
  All: allSkillsData,
  Programming: allSkillsData.filter((skill) => skill.category === 'Programming'),
  Data: allSkillsData.filter((skill) => skill.category === 'Data'),
  Frontend: allSkillsData.filter((skill) => skill.category === 'Frontend'),
  Backend: allSkillsData.filter((skill) => skill.category === 'Backend'),
  'Databases and messaging': allSkillsData.filter(
    (skill) => skill.category === 'Databases and messaging',
  ),
  'Machine learning': allSkillsData.filter(
    (skill) => skill.category === 'Machine learning',
  ),
  Tools: allSkillsData.filter((skill) => skill.category === 'Tools'),
}

export const getAllSkills = () => allSkillsData

export const getCategories = () => Object.keys(skills) as SkillCategory[]
