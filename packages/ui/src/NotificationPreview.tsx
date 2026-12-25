import { Avatar } from "./Avatar";

type NotificationPreviewProps = {
  app: string;
  time: string;
  title: string;
  body: string;
};

// 기기에 도착할 알림이 어떻게 보일지 미리 보여 준다
export function NotificationPreview({
  app,
  time,
  title,
  body,
}: NotificationPreviewProps) {
  return (
    <div className="flex flex-col gap-2 rounded-xl bg-floated p-4">
      <div className="flex items-center gap-2">
        <Avatar name={app} size={24} />
        <span className="min-w-0 flex-1 truncate text-t7 font-medium text-secondary">
          {app}
        </span>
        <span className="text-t7 text-tertiary">{time}</span>
      </div>
      <p className="text-t6 font-semibold">{title}</p>
      <p className="text-t6 text-secondary">{body}</p>
    </div>
  );
}
