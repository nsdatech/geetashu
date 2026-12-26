export function AnnouncementBar() {
  return (
    <p className="bg-esp-800 px-4 py-2 text-center text-[12px] leading-normal tracking-[0.02em] text-balance text-on-dark-muted md:text-[13px]">
      Now available on{" "}
      <strong className="font-medium text-cog-100">
        GeM — Government{" "}
        <span className="whitespace-nowrap">e-Marketplace</span>
      </strong>{" "}
      <span aria-hidden>·</span> Bulk &amp; institutional orders welcome
    </p>
  );
}
