type StateMessageProps = {
  title: string;
  description: string;
};

export function StateMessage({ title, description }: StateMessageProps) {
  return (
    <div className="flex flex-col items-center gap-2 px-5 py-10 text-center">
      <h1 className="text-t4 font-bold whitespace-pre-line">{title}</h1>
      <p className="text-t6 whitespace-pre-line text-secondary">
        {description}
      </p>
    </div>
  );
}
