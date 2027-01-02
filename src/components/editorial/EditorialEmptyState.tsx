interface EditorialEmptyStateProps {
  message: string;
}

export function EditorialEmptyState({ message }: EditorialEmptyStateProps) {
  return (
    <div className="h-full overflow-hidden md:pt-[15dvh]">
      <p className="text-base leading-snug text-ink">{message}</p>
    </div>
  );
}
