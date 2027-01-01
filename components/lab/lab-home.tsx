'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Award,
  BarChart3,
  BookOpen,
  Brain,
  Briefcase,
  Camera,
  Code2,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MonitorSmartphone,
  Plus,
  School,
  Server,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { SkillLogo } from '@/components/lab/skill-logo'
import { profile, news, newsMore } from '@/data/profile'
import {
  projects,
  projectCategories,
  selectedProjectIds,
  thesis,
  type ProjectCategory,
} from '@/data/projects'
import {
  experiences,
  otherExperience,
  additionalExperience,
} from '@/data/experience'
import { education, certifications } from '@/data/education'
import { skillGroups } from '@/data/skills'

const skillGroupIcons: Record<string, LucideIcon> = {
  Programming: Code2,
  Data: BarChart3,
  Frontend: MonitorSmartphone,
  Backend: Server,
  'Databases and messaging': Database,
  'Machine learning': Brain,
  Tools: Wrench,
}

// One icon per role, picked from what the job actually was.
const experienceIcons: Record<string, LucideIcon> = {
  'sdn-awilega': School,
  'freelance-social': Camera,
  dpmptsp: BarChart3,
  'tkm-teacher': BookOpen,
}

function range(start: string, end: string) {
  return `${start} – ${end}`
}

export function LabHome() {
  const [ready, setReady] = useState(false)
  const [newsOpen, setNewsOpen] = useState(false)
  const [bibOpen, setBibOpen] = useState(false)
  const [filter, setFilter] = useState<ProjectCategory | 'all' | 'selected'>(
    'selected',
  )

  const visibleProjects =
    filter === 'selected'
      ? selectedProjectIds
          .map((id) => projects.find((project) => project.id === id))
          .filter((project) => project !== undefined)
      : filter === 'all'
        ? projects
        : projects.filter((project) => project.categories.includes(filter))

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 20)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <div className={`lab-page ${ready ? 'ready' : ''}`}>
      <main className="lab-main">
        <section className="lab-top">
          <div>
            <h1>{profile.name}</h1>
            <p>
              Hi, I&apos;m {profile.shortName}. I&apos;m an MSc student in{' '}
              <b>Data &amp; Computational Science</b> at{' '}
              <a className="hl" href="https://www.ucd.ie">
                University College Dublin
              </a>
              .
            </p>
            <p>
              I analyse data in <b>Python, R, SQL, Power BI and Tableau</b>.
              Recent work covers customer retention, transaction risk, and Irish
              public finance. My bachelor&apos;s degree is in Informatics
              Engineering from{' '}
              <a className="hl" href="https://uinsgd.ac.id">
                UIN Sunan Gunung Djati Bandung
              </a>
              .
            </p>
            <p>
              I am looking for a graduate, internship or junior role in data,
              software or related technology work. I am based in{' '}
              <b>Dublin, Ireland</b>.
            </p>
          </div>
          <div className="lab-me">
            <Image
              src="/images/anissa.png"
              alt={profile.name}
              width={220}
              height={220}
              priority
            />
            <div className="lab-icons">
              <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
                <Github size={20} />
              </a>
              <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
            <div className="lab-pills">
              <a href={`mailto:${profile.email}`}>Say Hello</a>
              <a href={profile.cv}>CV</a>
            </div>
          </div>
        </section>

        <h2 id="news">News</h2>
        <div className="lab-news">
          <ul>
            {news.map((item) => (
              <li key={item.date + item.text}>
                <time>{item.date}</time>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
          <div className={`lab-more ${newsOpen ? 'open' : ''}`}>
            <ul>
              {newsMore.map((item) => (
                <li key={item.date + item.text}>
                  <time>{item.date}</time>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <button
            className="lab-showmore"
            type="button"
            aria-expanded={newsOpen}
            onClick={() => setNewsOpen((open) => !open)}
          >
            <Plus size={16} />
            <span>{newsOpen ? 'show less' : 'show more'}</span>
          </button>
        </div>

        <h2 className="peach" id="projects">
          Projects
        </h2>
        <div className="lab-pubs">
          <div
            className="lab-filter"
            role="group"
            aria-label="Filter projects by type"
          >
            {[{ id: 'all' as const, label: 'All' }, ...projectCategories].map(
              (item) => {
                const count =
                  item.id === 'all'
                    ? projects.length
                    : projects.filter((p) => p.categories.includes(item.id))
                        .length
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={filter === item.id}
                    onClick={() => setFilter(item.id)}
                  >
                    {item.label} <span>{count}</span>
                  </button>
                )
              },
            )}
          </div>
          {filter === 'selected' && (
            <p className="lab-selected-note">Selected projects</p>
          )}
          {visibleProjects.map((project) => (
            <article className="lab-pub" key={project.id}>
              <div className="lab-th">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={200}
                  height={125}
                />
              </div>
              <div>
                <span className="lab-tag">{project.kind}</span>
                <h3>
                  <Link href={`/projects/${project.id}`}>{project.title}</Link>
                </h3>
                <p className="au">{project.description}</p>
                <p className="ve">
                  {project.period} · {project.technologies.join(', ')}
                </p>
                <div className="lab-btns">
                  <Link href={`/projects/${project.id}`}>Read more</Link>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live demo
                    </a>
                  )}
                  {project.extraUrl && (
                    <a href={project.extraUrl} target="_blank" rel="noreferrer">
                      {project.extraLabel ?? 'More'}
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <h2 className="peach" id="thesis">
          Undergraduate Final Project
        </h2>
        <div className="lab-pubs">
          <article className="lab-pub">
            <div className="lab-th">
              <Image
                src={thesis.image}
                alt="Sibiku home screen"
                width={200}
                height={125}
              />
            </div>
            <div>
              <span className="lab-tag">Undergraduate final project</span>
              <h3>
                <a href={thesis.demo} target="_blank" rel="noreferrer">
                  {thesis.title}
                </a>
              </h3>
              <p className="au">
                <b>{thesis.author}</b>
              </p>
              <p className="ve">{thesis.venue}</p>
              <div className="lab-btns">
                <a href={thesis.demo} target="_blank" rel="noreferrer">
                  Live demo
                </a>
                <button
                  type="button"
                  aria-expanded={bibOpen}
                  onClick={() => setBibOpen((open) => !open)}
                >
                  BibTeX
                </button>
              </div>
              <div className={`lab-bib ${bibOpen ? 'open' : ''}`}>
                <div>
                  <pre>{thesis.bibtex}</pre>
                </div>
              </div>
            </div>
          </article>
        </div>

        <h2 id="skills">Skills</h2>
        <div className="lab-news">
          {skillGroups.map((group) => {
            const GroupIcon = skillGroupIcons[group.name] ?? Wrench
            return (
              <div className="lab-skill-group" key={group.name}>
                <b>
                  <GroupIcon size={17} aria-hidden="true" />
                  {group.name}
                </b>
                <ul className="lab-certs">
                  {group.items.map((item) => (
                    <li key={item}>
                      <SkillLogo name={item} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <h2 id="experience">Experience</h2>
        <div className="lab-news">
          <ul className="lab-rows">
            {experiences.map((item) => {
              const RowIcon = experienceIcons[item.id] ?? Briefcase
              return (
                <li key={item.id}>
                  <time>{range(item.startDate, item.endDate)}</time>
                  <i aria-hidden="true">
                    <RowIcon size={17} />
                  </i>
                  <span>
                    <b>{item.title}</b>, {item.company}. {item.description}
                  </span>
                </li>
              )
            })}
          </ul>
          <p className="lab-other-label">Other experience</p>
          <ul className="lab-certs">
            {otherExperience.map((item) => (
              <li key={item.id}>
                {item.title} · {item.period}
              </li>
            ))}
          </ul>
          <ul className="lab-certs">
            {additionalExperience.map((item) => (
              <li key={item.id}>
                <Users size={15} aria-hidden="true" />
                {item.title} · {item.period}
              </li>
            ))}
          </ul>
        </div>

        <h2 id="education">Education</h2>
        <div className="lab-news">
          <ul className="lab-rows">
            {education.map((item) => (
              <li key={item.id}>
                <time>{range(item.startDate, item.endDate)}</time>
                <i aria-hidden="true">
                  <GraduationCap size={17} />
                </i>
                <span>
                  <b>{item.degree}</b>, {item.institution}.
                  {item.description ? ` ${item.description}` : ''}
                </span>
              </li>
            ))}
          </ul>
          <ul className="lab-certs">
            {certifications.map((cert) => (
              <li key={cert.name}>
                <Award size={15} aria-hidden="true" />
                <span>
                  {cert.name} <em>· {cert.issuer}, {cert.year}</em>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  )
}
