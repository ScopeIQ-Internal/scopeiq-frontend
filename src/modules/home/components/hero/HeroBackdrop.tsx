/** Drifting lime aurora and a moving perspective grid behind the hero. */
export function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <i className="iq-aurora-a absolute left-1/2 top-[-320px] -ml-[450px] h-[620px] w-[900px] rounded-full" />
      <i className="iq-aurora-b absolute left-[8%] top-[30%] h-[520px] w-[620px] rounded-full" />
      <div className="iq-floor absolute inset-x-[-50%] bottom-[-10%] h-[70%]" />
    </div>
  );
}
