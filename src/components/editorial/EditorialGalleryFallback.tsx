export function EditorialGalleryFallback() {
  return (
    <div
      className="flex h-full w-full flex-col pb-12 md:block md:mt-[15dvh] md:h-[85dvh] md:pb-0"
      aria-busy="true"
    >
      <div className="min-h-0 flex-1 w-full border-t border-b border-l border-line bg-paper md:flex-none md:h-[64.7dvh]" />
      <div className="mt-4 h-4 shrink-0 md:hidden" />
      <div className="mt-3 h-5.5 shrink-0 md:hidden" />
    </div>
  );
}
