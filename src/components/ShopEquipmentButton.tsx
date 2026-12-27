import { CalculatorPromo } from './CalculatorPromo';
import { useSectionVisible } from './useSectionVisible';
import './FloatingButtons.css';

/** Floating shortcut to the equipment. Pages with their own bottom bar or form leave it out. */
export function ShopEquipmentButton({ href = '/equipment' }: { href?: string }) {
  return <a className="float-button float-button--shop" href={href}>Equipment</a>;
}

/** The same pair on the equipment page, out of the way while someone fills in the quote form. */
export function EquipmentPageButtons() {
  const inForm = useSectionVisible('.quote-request-section');
  if (inForm) return null;
  return (
    <>
      <CalculatorPromo after=".hero-actions" />
      <ShopEquipmentButton href="#equipment" />
    </>
  );
}
