type AvatarSize = 24 | 40 | 48;

type AvatarProps = {
  name: string;
  size?: AvatarSize;
};

const SIZE_CLASS: Record<AvatarSize, string> = {
  24: "size-6 text-st13",
  40: "size-10 text-t6",
  48: "size-12 text-t4",
};

export function Avatar({ name, size = 40 }: AvatarProps) {
  const initial = Array.from(name.trim())[0] ?? "";

  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-floated font-bold text-secondary ${SIZE_CLASS[size]}`}
    >
      {initial}
    </span>
  );
}
