import type { ComponentPropsWithRef } from "react";

type TextButtonProps = Omit<ComponentPropsWithRef<"button">, "className">;

// 배경이 없는 버튼. 주된 버튼 아래에 두는 덜 중요한 선택에 쓴다
export function TextButton({ type = "button", ...rest }: TextButtonProps) {
  return (
    <button
      type={type}
      className="px-4 py-3 text-t6 font-medium text-secondary enabled:cursor-pointer disabled:text-disabled"
      {...rest}
    />
  );
}
