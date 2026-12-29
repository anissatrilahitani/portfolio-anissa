'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { projects } from '@/data/projects'

export default function ProjectPage() {
  const router = useRouter()
  const params = useParams()
  const slug = params?.slug?.toString() || ''
  const project = projects.find((item) => item.id === slug)

  useEffect(() => {
    if (!project) router.push('/#projects')
  }, [project, router])

  if (!project) {
    return (
      <div className="lab-detail">
        <p>Loading project...</p>
      </div>
    )
  }

  return (
    <div className="lab-page ready">
      <main className="lab-detail">
        <Link className="back" href="/#projects">
          Back to projects
        </Link>
        <span className="lab-tag">{project.kind}</span>
        <h1>{project.title}</h1>
        <p className="ve">
          {project.period} · {project.technologies.join(', ')}
        </p>
        <div className="cover">
          <Image
            src={project.image}
            alt={project.title}
            width={900}
            height={520}
            priority
          />
        </div>
        <p>{project.longDescription || project.description}</p>
        <h2 className="peach">What I did</h2>
        <div className="lab-pubs">
          <ul>
            {project.achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="lab-btns">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                Demo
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
        {project.gallery && project.gallery.length > 0 && (
          <>
            <h2>Gallery</h2>
            <div className="lab-news">
              <div className="lab-gallery">
                {project.gallery.map((item) => (
                  <Image
                    key={item.src}
                    src={item.src}
                    alt={item.alt ?? project.title}
                    width={280}
                    height={160}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
