import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import './ImageLightbox.css';

export interface LightboxImage {
  src: string;
  alt: string;
  title: string;
  eyebrow?: string;
}

interface ImageLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
  children?: ReactNode;
}

export function ImageLightbox({ image, onClose, children }: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isOpen = image !== null;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    dialog.showModal();
    closeButtonRef.current?.focus({ preventScroll: true });
    return () => dialog.close();
  }, [isOpen]);

  if (!image) return null;

  function dismiss() {
    dialogRef.current?.close();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="image-lightbox"
      data-lenis-prevent=""
      aria-labelledby="image-lightbox-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left || event.clientX >= bounds.right ||
          event.clientY < bounds.top || event.clientY >= bounds.bottom
        ) dismiss();
      }}
    >
      <header className="image-lightbox__header">
        <div>
          {image.eyebrow && <p className="image-lightbox__eyebrow">{image.eyebrow}</p>}
          <h2 id="image-lightbox-title">{image.title}</h2>
        </div>
        <button
          type="button"
          ref={closeButtonRef}
          aria-label="Close image"
          className="image-lightbox__close"
          onClick={dismiss}
        >
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <div className="image-lightbox__stage">
        <ResilientImage
          src={image.src}
          alt={image.alt}
          fallbackTitle={image.title}
          className="image-lightbox__image"
        />
      </div>
      {children && <footer className="image-lightbox__actions">{children}</footer>}
    </dialog>
  );
}