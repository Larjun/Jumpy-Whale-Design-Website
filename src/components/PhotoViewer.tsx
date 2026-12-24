import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { useSlides } from '@/lib/useSlides'

type SlidesProps = { name: string; photos: string[] }

function Arrows({ step }: { step: (by: number) => void }) {
  return (
    <>
      <button
        type="button"
        className="viewer-button viewer-left"
        aria-label="Previous photo"
        onClick={() => step(-1)}
      >
        <Icon name="left" />
      </button>
      <button
        type="button"
        className="viewer-button viewer-right"
        aria-label="Next photo"
        onClick={() => step(1)}
      >
        <Icon name="right" />
      </button>
    </>
  )
}

function FullScreen({
  name,
  photos,
  start,
  onClose,
}: SlidesProps & { start: number; onClose: (at: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { current, step, trackProps } = useSlides(photos.length, start)

  // Opens before useSlides moves to the starting photo, which needs the dialog to have a size.
  useLayoutEffect(() => {
    const element = dialog.current
    element?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      element?.close()
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      className="fullscreen"
      aria-label={`${name} photos, full screen`}
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault()
        onClose(current)
      }}
    >
      <div {...trackProps}>
        {photos.map((path, i) => (
          <Photo key={path} path={path} large sizes="100vw" alt={`${name}, photo ${i + 1}`} />
        ))}
      </div>
      {photos.length > 1 && <Arrows step={step} />}
      <button
        type="button"
        className="viewer-button viewer-top"
        aria-label="Close"
        onClick={() => onClose(current)}
      >
        <Icon name="close" />
      </button>
      <span className="viewer-count">
        {current + 1} / {photos.length}
      </span>
    </dialog>
  )
}

export function PhotoViewer({ name, photos: allPhotos }: SlidesProps) {
  // Skips a photo that isn't on ImageKit, so a gap in the numbering doesn't show a broken image.
  const [missing, setMissing] = useState<string[]>([])
  const photos = allPhotos.filter((path) => !missing.includes(path))
  const skip = (path: string) => () => setMissing((paths) => [...paths, path])

  const { current, go, step, trackProps } = useSlides(photos.length)
  const [fullScreen, setFullScreen] = useState(false)

  // The arrow keys work anywhere on the page, except in full screen, which has its own.
  useEffect(() => {
    if (fullScreen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [fullScreen, step])

  return (
    <>
      <div className="viewer">
        <div {...trackProps} role="region" aria-label={`${name} photos, use the arrow keys`}>
          {photos.map((path, i) => (
            <Photo
              key={path}
              path={path}
              large
              sizes="(min-width: 1290px) 1240px, 96vw"
              alt={`${name}, photo ${i + 1}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'auto'}
              onError={skip(path)}
            />
          ))}
        </div>
        {photos.length > 1 && <Arrows step={step} />}
        <button
          type="button"
          className="viewer-button viewer-top"
          aria-label="Full screen"
          onClick={() => setFullScreen(true)}
        >
          <Icon name="expand" />
        </button>
        <span className="viewer-count">
          {current + 1} / {photos.length}
        </span>
      </div>

      {photos.length > 1 && (
        <div className="thumbs">
          {photos.map((path, i) => (
            <button
              key={path}
              type="button"
              aria-label={`Photo ${i + 1}`}
              aria-current={i === current || undefined}
              onClick={() => go(i)}
            >
              <Photo
                path={path}
                sizes="(min-width: 901px) 200px, 31vw"
                loading="eager"
                onError={skip(path)}
              />
            </button>
          ))}
        </div>
      )}

      {fullScreen && (
        <FullScreen
          name={name}
          photos={photos}
          start={current}
          onClose={(at) => {
            setFullScreen(false)
            go(at, false)
          }}
        />
      )}
    </>
  )
}
