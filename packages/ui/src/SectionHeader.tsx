type SectionHeaderProps = {
  eyebrow: string;
  title: string;
};

export function SectionHeader({ eyebrow, title }: SectionHeaderProps) {
  return (
    <header className="flex flex-col gap-1 pb-3">
      <p className="text-t7 font-medium text-secondary">{eyebrow}</p>
      <h2 className="text-t4 font-bold whitespace-pre-line">{title}</h2>
    </header>
  );
}
