export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Data'
  | 'Web and databases'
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
      'purrr',
      'readr',
      'DuckDB',
      'Matplotlib',
      'Seaborn',
      'Tableau',
    ],
  },
  {
    name: 'Web and databases',
    items: [
      'Laravel',
      'React.js',
      'Next.js',
      'NestJS',
      'Express.js',
      'Gin',
      'Flask',
      'FastAPI',
      'Streamlit',
      'MongoDB',
      'PostgreSQL',
      'MySQL',
      'Redis',
      'Kafka',
      'RabbitMQ',
    ],
  },
  {
    name: 'Machine learning',
    items: [
      'scikit-learn',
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
  'Web and databases': allSkillsData.filter(
    (skill) => skill.category === 'Web and databases',
  ),
  'Machine learning': allSkillsData.filter(
    (skill) => skill.category === 'Machine learning',
  ),
  Tools: allSkillsData.filter((skill) => skill.category === 'Tools'),
}

export const getAllSkills = () => allSkillsData

export const getCategories = () => Object.keys(skills) as SkillCategory[]
