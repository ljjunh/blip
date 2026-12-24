import { ChevronIcon } from "./ChevronIcon";
import { ExternalIcon } from "./ExternalIcon";

type LinkRowProps = {
  children: string;
  description?: string;
  // 서비스 밖으로 나가는 링크. 화살표 대신 바깥 링크 아이콘을 쓴다
  external?: boolean;
};

export function LinkRow({ children, description, external }: LinkRowProps) {
  return (
    <span className="flex items-center justify-between gap-3 py-3">
      <span className="flex min-w-0 flex-col">
        <span className="text-t5 font-medium">{children}</span>
        {description && (
          <span className="text-t7 text-secondary">{description}</span>
        )}
      </span>
      {external ? <ExternalIcon /> : <ChevronIcon />}
    </span>
  );
}
