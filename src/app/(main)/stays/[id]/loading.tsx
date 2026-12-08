/** Shown instantly while a stay page loads, so a tap on a card always gets feedback. */
export default function StayLoading() {
  const block = "rounded-xl bg-[var(--color-sand)] animate-pulse";
  return (
    <div className="bg-white pt-[84px] sm:pt-28 pb-16" aria-busy="true" aria-label="Loading stay">
      <div className="pp-container">
        <div className={`${block} !rounded-[22px] sm:!rounded-[28px] aspect-[4/3] sm:aspect-[16/7] w-full`} />
        <div className="mt-2 grid grid-cols-5 gap-2 sm:hidden">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`${block} aspect-square`} />
          ))}
        </div>
        <div className={`${block} mt-6 h-9 w-2/3 sm:w-1/3`} />
        <div className={`${block} mt-3 h-4 w-1/2 sm:w-1/4`} />
        <div className="mt-6 grid grid-cols-3 gap-2 sm:max-w-md">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className={`${block} h-14`} />
          ))}
        </div>
        <div className="mt-8 space-y-3 sm:max-w-2xl">
          <div className={`${block} h-4 w-full`} />
          <div className={`${block} h-4 w-11/12`} />
          <div className={`${block} h-4 w-4/5`} />
        </div>
      </div>
    </div>
  );
}
