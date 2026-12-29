'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { ProjectGalleryImage } from '@/data/projects'

type ProjectGalleryProps = {
  images: ProjectGalleryImage[]
  title: string
}

export default function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [index, setIndex] = useState<number | null>(null)
  const touchStart = useRef<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])
  const lastOpened = useRef(0)

  const total = images.length
  const open = index !== null

  const close = useCallback(() => setIndex(null), [])
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + total) % total)),
    [total],
  )
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % total)),
    [total],
  )

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') prev()
      if (event.key === 'ArrowRight') next()
    }

    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
      thumbRefs.current[lastOpened.current]?.focus()
    }
  }, [open, close, prev, next])

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStart.current === null) return
    const delta = event.changedTouches[0].clientX - touchStart.current
    if (delta > 50) prev()
    if (delta < -50) next()
    touchStart.current = null
  }

  const current = index !== null ? images[index] : null

  return (
    <>
      <div className="lab-gallery">
        {images.map((item, i) => (
          <button
            key={item.src}
            ref={(el) => {
              thumbRefs.current[i] = el
            }}
            type="button"
            aria-label={`Open image ${i + 1}: ${item.caption ?? item.alt ?? title}`}
            onClick={() => {
              lastOpened.current = i
              setIndex(i)
            }}
          >
            <Image
              src={item.src}
              alt={item.alt ?? title}
              width={280}
              height={160}
            />
          </button>
        ))}
      </div>

      {current && (
        <div
          className="lab-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          onClick={close}
          onTouchStart={(event) => {
            touchStart.current = event.touches[0].clientX
          }}
          onTouchEnd={onTouchEnd}
        >
          <button
            ref={closeRef}
            type="button"
            className="lab-lightbox-close"
            aria-label="Close gallery"
            onClick={close}
          >
            <X size={22} />
          </button>

          {total > 1 && (
            <button
              type="button"
              className="lab-lightbox-nav prev"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation()
                prev()
              }}
            >
              <ChevronLeft size={26} />
            </button>
          )}

          <figure onClick={(event) => event.stopPropagation()}>
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt ?? title}
              width={1600}
              height={1000}
              sizes="90vw"
            />
            <figcaption>
              <span>{current.caption ?? current.alt}</span>
              <span>
                {index! + 1} / {total}
              </span>
            </figcaption>
          </figure>

          {total > 1 && (
            <button
              type="button"
              className="lab-lightbox-nav next"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation()
                next()
              }}
            >
              <ChevronRight size={26} />
            </button>
          )}
        </div>
      )}
    </>
  )
}
