export interface Experience {
  id: string
  title: string
  company: string
  location: string
  startDate: string
  endDate: string
  description: string
  achievements: string[]
  type?: 'work' | 'freelance' | 'internship' | 'leadership'
}

export const experiences: Experience[] = [
  {
    id: 'dpmptsp',
    title: 'Data Analyst Assistant',
    company: 'DPMPTSP Kabupaten Sumedang',
    location: 'Sumedang, Indonesia',
    startDate: 'Sep 2024',
    endDate: 'Dec 2024',
    description:
      'Organised and checked business registration (NIB) data for local UMKM, supported the public with records, built a Laravel website, and prepared Mall Pelayanan Publik reports.',
    achievements: [
      'Organised and checked business registration (NIB) data for local UMKM using Excel.',
      'Helped members of the public create, update and verify their business records.',
      'Built a new DPMPTSP website in PHP with the Laravel framework. The office IT team later studied this work because Laravel was not yet in use in the team.',
      'Prepared Mall Pelayanan Publik (MPP) reports for Q1, Q2 and Q3 2024: office NIB data (DP.NIB Kantor), project data (DP.Proyek), risk-based business licensing reports for Kabupaten Sumedang, and the permit list (List Izin).',
    ],
    type: 'internship',
  },
  {
    id: 'sdn-awilega',
    title: 'English and Mathematics Teacher',
    company: 'SDN Awilega',
    location: 'Indonesia',
    startDate: 'Aug 2025',
    endDate: 'Aug 2026',
    description:
      'Taught basic English to grades 3–5 and mathematics to grade 3 students.',
    achievements: [
      'Taught basic English to grades 3–5 and mathematics to grade 3 students.',
    ],
    type: 'work',
  },
  {
    id: 'freelance-social',
    title: 'Freelance Social Media Content Producer',
    company: 'Instagram',
    location: 'Remote',
    startDate: 'Jul 2025',
    endDate: 'Present',
    description:
      'Create, edit and publish Instagram content, and use reach and engagement figures to decide what to post next.',
    achievements: [
      'Create, edit and publish Instagram content, and use reach and engagement figures to decide what to post next.',
    ],
    type: 'freelance',
  },
  {
    id: 'food-sales',
    title: 'Part-time Food Sales Assistant',
    company: 'Local food seller',
    location: 'Indonesia',
    startDate: 'Mar 2024',
    endDate: 'Apr 2025',
    description:
      'Sold food such as risol and packed rice meals on university class days, usually from 8:00 to 16:00.',
    achievements: [
      'Sold food such as risol and packed rice meals on university class days, usually from 8:00 to 16:00.',
    ],
    type: 'work',
  },
  {
    id: 'small-gift',
    title: 'Small Gift Business',
    company: 'Bouquets and balloons',
    location: 'Indonesia',
    startDate: 'Jan 2024',
    endDate: 'May 2025',
    description:
      'Took customer orders on WhatsApp with a small team of friends, then helped make and send flower bouquets and balloons.',
    achievements: [
      'Took customer orders on WhatsApp with a small team of friends, then helped make and send flower bouquets and balloons.',
    ],
    type: 'work',
  },
  {
    id: 'tkm-teacher',
    title: 'English and Mathematics Teacher',
    company: 'TKM Lansia Berkah',
    location: 'Sumedang, Indonesia',
    startDate: 'Aug 2022',
    endDate: 'Jan 2024',
    description:
      'Taught basic English vocabulary and simple mathematics to children in local communities.',
    achievements: [
      'Taught basic English vocabulary and simple mathematics to children in local communities.',
    ],
    type: 'work',
  },
]

export const additionalExperience = [
  {
    id: 'sema-fst',
    title: 'SEMA FST',
    period: '2023–2024',
    text: 'Recorded official letters, supported administration and helped organise faculty events.',
  },
  {
    id: 'orientation',
    title: 'Orientation Staff',
    period: '2022–2023',
    text: 'Served as event MC and helped coordinate schedules with organising committees.',
  },
]
