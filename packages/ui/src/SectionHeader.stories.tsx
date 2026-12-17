import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionHeader } from "./SectionHeader";

const meta = {
  component: SectionHeader,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SectionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    eyebrow: "돈을 벌고 있나요?",
    title: "매출이 2년 연속 늘었어요",
  },
};

export const LongTitle: Story = {
  args: {
    eyebrow: "큰손이 최근에 움직였나요?",
    title: "최근 석 달 동안 국민연금공단을 포함한 세 곳이 지분을 늘렸어요",
  },
};
