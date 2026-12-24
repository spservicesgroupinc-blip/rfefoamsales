import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight, Check, Wrench, X } from 'lucide-react';
import type { EquipmentItem } from '../data/equipment';
import { MagneticButton } from '../motion/PointerEffects';
import { ResilientImage } from './ResilientImage';
import './EquipmentShowcase.css';

interface EquipmentSpecModalProps {
  item: EquipmentItem | null;
  onClose: () => void;
  onQuoteItem: (item: EquipmentItem) => void;
  onServiceItem: (item: EquipmentItem) => void;
}

export function EquipmentSpecModal({ item, onClose, onQuoteItem, onServiceItem }: EquipmentSpecModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isOpen = item !== null;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    dialog.showModal();
    closeButtonRef.current?.focus({ preventScroll: true });
    return () => dialog.close();
  }, [isOpen]);

  if (!item) return null;

  function dismiss() {
    dialogRef.current?.close();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="equipment-dialog"
      data-lenis-prevent=""
      aria-labelledby="spec-modal-title"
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
      <header className="equipment-dialog__header">
        <div>
          <p className="equipment-dialog__model">{item.categoryLabel} · {item.modelCode}</p>
          <h2 id="spec-modal-title">{item.name}</h2>
        </div>
        <button
          type="button"
          ref={closeButtonRef}
          aria-label="Close specifications"
          className="equipment-dialog__close"
          onClick={dismiss}
        >
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <div className="equipment-dialog__body">
        <div className="equipment-visual equipment-dialog__visual" data-category={item.category}>
          <ResilientImage
            src={item.image}
            alt={item.imageAlt}
            fallbackTitle={item.name}
            className="equipment-visual__image"
          />
        </div>
        <div className="equipment-dialog__detail">
          <p className="equipment-dialog__summary">{item.summary}</p>
          <dl className="equipment-specs equipment-dialog__specs">
            {item.specs.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="equipment-dialog__features">
            <h3>Field durability</h3>
            <p>{item.hoverHighlight}</p>
            <ul>
              {item.durabilityPoints.map((point) => (
                <li key={point}>
                  <Check size={16} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <footer className="equipment-dialog__actions">
        <MagneticButton
          type="button"
          className="button button--primary"
          onClick={() => {
            dialogRef.current?.close();
            onQuoteItem(item);
          }}
        >
          {item.category === 'proportioners' ? 'Apply to purchase' : 'Get a quote'} <ArrowUpRight size={17} aria-hidden="true" />
        </MagneticButton>
        <button
          type="button"
          className="button button--outline equipment-dialog__service"
          onClick={() => {
            dialogRef.current?.close();
            onServiceItem(item);
          }}
        >
          Book service <Wrench size={16} aria-hidden="true" />
        </button>
      </footer>
    </dialog>
  );
}
