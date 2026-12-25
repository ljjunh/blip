import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckList } from "./CheckList";

const meta = {
  component: CheckList,
  args: {
    items: [
      "공시가 올라온 날에만 보내요",
      "광고 알림은 보내지 않아요",
      "종목 화면에서 언제든 끌 수 있어요",
    ],
  },
} satisfies Meta<typeof CheckList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
