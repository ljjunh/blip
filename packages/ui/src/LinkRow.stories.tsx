import type { Meta, StoryObj } from "@storybook/react-vite";
import { LinkRow } from "./LinkRow";

const meta = {
  component: LinkRow,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  args: { children: "최근 2년 공시 27건 모두 보기" },
} satisfies Meta<typeof LinkRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const External: Story = {
  args: {
    children: "금융감독원에서 공시 원문 보기",
    description: "Blip 밖의 화면이 열려요",
    external: true,
  },
};
