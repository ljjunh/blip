type CheckListProps = {
  items: string[];
};

// 약속이나 사실을 체크 표시와 함께 나열한다
export function CheckList({ items }: CheckListProps) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2">
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            className="size-5 shrink-0 text-icon-secondary"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m4.2 10.4 3.7 3.8 7.9-7.9" />
          </svg>
          <span className="text-t5">{item}</span>
        </li>
      ))}
    </ul>
  );
}
