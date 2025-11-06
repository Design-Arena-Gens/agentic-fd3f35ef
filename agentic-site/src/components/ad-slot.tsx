import clsx from "clsx";

type AdSlotProps = {
  slotId: string;
  className?: string;
};

export function AdSlot({ slotId, className }: AdSlotProps) {
  return (
    <div className={clsx("ad-slot", className)} data-slot={slotId} role="complementary" aria-label="Ad placement">
      {/* Google AdSense Slot: {slotId} */}
      <span className="text-xs font-semibold text-slate-500">Reserved Ad Space</span>
    </div>
  );
}
