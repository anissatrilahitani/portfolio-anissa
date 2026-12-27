export interface ProjectGalleryImage {
  src: string
  alt?: string
  caption?: string
}

export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  technologies: string[]
  achievements: string[]
  image: string
  gallery?: ProjectGalleryImage[]
  github?: string
  liveUrl?: string
  featured: boolean
  period: string
  kind: string
}

export const projects: Project[] = [
  {
    id: 'sibiku-sibi',
    title: 'SIBI Sign Language Learning Application',
    description:
      'Web-based SIBI learning app with a YOLOv8 model for letters A–Z and numbers 1–9, plus camera practice, quizzes and a leaderboard.',
    longDescription:
      'Final-year project: a web-based SIBI sign language learning application using YOLOv8 for image classification. I collected and prepared a SIBI gesture image dataset from Kaggle, trained a YOLOv8-cls model in Google Colab, and connected the selected model to a React, NestJS, Flask and MongoDB app so users received live camera feedback.',
    technologies: [
      'YOLOv8',
      'React.js',
      'NestJS',
      'Flask',
      'MongoDB',
      'PyTorch',
      'OpenCV',
    ],
    achievements: [
      'Collected and prepared a SIBI gesture image dataset from Kaggle for letters A–Z and numbers 1–9.',
      'Trained a YOLOv8-cls classification model in Google Colab using Python, Ultralytics YOLOv8, PyTorch and OpenCV.',
      'Compared training scenarios and selected the model with Top-1 Accuracy of 90.27%, precision and recall of 93.08%, and F1-score of 93.06%.',
      'Built the web app with React.js, NestJS, Flask and MongoDB, including learning videos, camera-based gesture practice, quizzes and a leaderboard.',
      'Connected the trained model to the app so users received live feedback from the camera.',
    ],
    image: '/images/projects/sibiku/sibiku.jpeg',
    gallery: [
      {
        src: '/images/projects/sibiku/sibiku.jpeg',
        alt: 'Sibiku SIBI homepage',
        caption: 'Homepage',
      },
      {
        src: '/images/projects/sibiku/login.png',
        alt: 'Sibiku SIBI login page',
        caption: 'Login page',
      },
      {
        src: '/images/projects/sibiku/register.png',
        alt: 'Sibiku SIBI register page',
        caption: 'Register page',
      },
      {
        src: '/images/projects/sibiku/lesson1.png',
        alt: 'Sibiku SIBI lesson page one',
        caption: 'Lesson page one',
      },
      {
        src: '/images/projects/sibiku/lesson2.png',
        alt: 'Sibiku SIBI lesson page two',
        caption: 'Lesson page two',
      },
      {
        src: '/images/projects/sibiku/lesson3.png',
        alt: 'Sibiku SIBI lesson page three',
        caption: 'Lesson page three',
      },
      {
        src: '/images/projects/sibiku/practice.png',
        alt: 'Sibiku SIBI practice page',
        caption: 'Practice page',
      },
      {
        src: '/images/projects/sibiku/quiz.png',
        alt: 'Sibiku SIBI quiz page',
        caption: 'Quiz page',
      },
      {
        src: '/images/projects/sibiku/quiz2.png',
        alt: 'Sibiku SIBI quiz result page',
        caption: 'Quiz result page',
      },
      {
        src: '/images/projects/sibiku/profile.png',
        alt: 'Sibiku SIBI profile page',
        caption: 'Profile page',
      },
      {
        src: '/images/projects/sibiku/leaderboard.png',
        alt: 'Sibiku SIBI leaderboard page',
        caption: 'Leaderboard page',
      },
    ],
    liveUrl: 'https://sibi-frontend.vercel.app',
    featured: true,
    period: '2024 – 2025',
    kind: 'Undergraduate final project',
  },
  {
    id: 'customer-churn',
    title: 'Customer Churn Analysis',
    description:
      'STAT40800 coursework: explored churn for 1,400 telecom customers with statistical tests, logistic regression, Random Forest, and clustering.',
    longDescription:
      'Coursework for STAT40800 at University College Dublin. Combined telecom customer data for 1,400 customers and explored churn patterns with pandas, Matplotlib and Seaborn. Used t-tests, a chi-square test, logistic regression and a Random Forest classifier to study and predict churn. Applied k-means and Ward clustering to group customers; tenure and contract type were the clearest patterns linked to churn.',
    technologies: [
      'Python',
      'pandas',
      'Matplotlib',
      'Seaborn',
      'scikit-learn',
    ],
    achievements: [
      'Combined telecom customer data for 1,400 customers and explored churn patterns with pandas, Matplotlib and Seaborn.',
      'Used t-tests, a chi-square test, logistic regression and a Random Forest classifier to study and predict churn.',
      'Applied k-means and Ward clustering to group customers; tenure and contract type were the clearest patterns linked to churn.',
    ],
    image: '/images/projects/churn.svg',
    featured: true,
    period: 'Autumn 2026',
    kind: 'Academic project · UCD',
  },
  {
    id: 'ireland-earnings',
    title: 'Ireland Earnings and Employment Analysis',
    description:
      'STAT30340 coursework: analysed CSO Ireland earnings, hours and employment for 17 sectors from 2008 to 2025 in R.',
    longDescription:
      'Coursework for STAT30340 at University College Dublin. Analysed CSO Ireland data on earnings, hours and employment for 17 sectors from 2008 to 2025, using dplyr, ggplot2 and purrr. Used the ggridges package to compare earnings-growth distributions across sectors and time periods. Wrote an R function and S3 methods to estimate annual growth rates, confidence intervals and doubling times by sector.',
    technologies: ['R', 'dplyr', 'ggplot2', 'purrr', 'ggridges'],
    achievements: [
      'Analysed CSO Ireland data on earnings, hours and employment for 17 sectors from 2008 to 2025, using dplyr, ggplot2 and purrr.',
      'Used the ggridges package to compare earnings-growth distributions across sectors and time periods.',
      'Wrote an R function and S3 methods to estimate annual growth rates, confidence intervals and doubling times by sector.',
    ],
    image: '/images/projects/earnings.svg',
    featured: true,
    period: 'Autumn 2026',
    kind: 'Academic project · UCD',
  },
  {
    id: 'dpmptsp-website',
    title: 'DPMPTSP Kabupaten Sumedang Website',
    description:
      'Built a new DPMPTSP website in PHP with Laravel during the data analyst assistant placement. The office IT team later studied the work because Laravel was not yet in use there.',
    longDescription:
      'During the Data Analyst Assistant role at DPMPTSP Kabupaten Sumedang, I built a new DPMPTSP website in PHP with the Laravel framework. The office IT team later studied this work because Laravel was not yet in use in the team.',
    technologies: ['PHP', 'Laravel'],
    achievements: [
      'Built a new DPMPTSP website in PHP with the Laravel framework.',
      'The office IT team later studied this work because Laravel was not yet in use in the team.',
    ],
    image: '/images/projects/dpmptsp.svg',
    featured: true,
    period: 'Sep 2024 – Dec 2024',
    kind: 'Work project',
  },
]

export const thesis = {
  title:
    'Development of a Web-Based SIBI Sign Language Learning Application Using YOLOv8 for Image Classification',
  author: 'Anissa Tri Lahitani',
  venue: 'Undergraduate thesis, UIN Sunan Gunung Djati Bandung, 2025',
  demo: 'https://sibi-frontend.vercel.app',
  image: '/images/projects/sibiku/sibiku.jpeg',
  bibtex: `@thesis{lahitani2025sibi,
  title  = {Development of a Web-Based SIBI Sign Language Learning Application Using YOLOv8 for Image Classification},
  author = {Lahitani, Anissa Tri},
  school = {UIN Sunan Gunung Djati Bandung},
  year   = {2025}
}`,
}
