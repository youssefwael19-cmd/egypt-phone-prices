export default function AdCode({ slot }: { slot: string }) {
  return (
    <>
      <div className="ad-slot" data-ad-slot={slot} aria-hidden="true" />
      <div className="ad-slot" data-ad-slot={`${slot}-footer`} aria-hidden="true" />
    </>
  );
}
