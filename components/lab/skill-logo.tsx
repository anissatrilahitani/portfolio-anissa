const devicon = (slug: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${slug}/${slug}-original.svg`

const simpleIcon = (slug: string) => `https://cdn.simpleicons.org/${slug}`

// Tableau is no longer served by cdn.simpleicons.org; this pinned copy is
// monochrome but still the official mark.
const tableau =
  'https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/tableau.svg'

// Power BI was removed from later Simple Icons releases with other Microsoft marks.
const powerBi =
  'https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/powerbi.svg'

// Only official logos. Skills without one (SQL, Excel, tidyverse packages,
// YOLOv8, Office apps) stay as text rather than borrowing a look-alike.
const logos: Record<string, string> = {
  Python: devicon('python'),
  R: devicon('r'),
  PHP: devicon('php'),
  JavaScript: devicon('javascript'),
  TypeScript: devicon('typescript'),
  Go: devicon('go'),
  HTML: devicon('html5'),
  pandas: devicon('pandas'),
  NumPy: devicon('numpy'),
  Matplotlib: devicon('matplotlib'),
  DuckDB: simpleIcon('duckdb'),
  Tableau: tableau,
  'Tableau Public': tableau,
  'Power BI': powerBi,
  Laravel: devicon('laravel'),
  'React.js': devicon('react'),
  'Next.js': devicon('nextjs'),
  NestJS: devicon('nestjs'),
  'Express.js': devicon('express'),
  Astro: devicon('astro'),
  'Tailwind CSS': devicon('tailwindcss'),
  'Ant Design': devicon('antdesign'),
  Vite: devicon('vitejs'),
  Prisma: devicon('prisma'),
  WordPress: devicon('wordpress'),
  Git: devicon('git'),
  Nginx: devicon('nginx'),
  Caddy: simpleIcon('caddy'),
  Gin: simpleIcon('gin'),
  Flask: devicon('flask'),
  FastAPI: devicon('fastapi'),
  MongoDB: devicon('mongodb'),
  PostgreSQL: devicon('postgresql'),
  MySQL: devicon('mysql'),
  Redis: devicon('redis'),
  Kafka: devicon('apachekafka'),
  RabbitMQ: devicon('rabbitmq'),
  'scikit-learn': devicon('scikitlearn'),
  PyTorch: devicon('pytorch'),
  OpenCV: devicon('opencv'),
  'TensorFlow Lite': devicon('tensorflow'),
  'Google Colab': simpleIcon('googlecolab'),
  Docker: devicon('docker'),
}

export function SkillLogo({ name }: { name: string }) {
  const src = logos[name]
  if (!src) return null
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" width={18} height={18} loading="lazy" />
  )
}
