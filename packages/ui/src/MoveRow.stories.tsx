import type { Meta, StoryObj } from "@storybook/react-vite";
import { MoveRow } from "./MoveRow";

const meta = {
  component: MoveRow,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  args: {
    title: "국민연금공단",
    subtitle: "10월 2일 공시",
    value: "1.03%p 줄임",
    valueTone: "down",
    valueSub: "지분 10.86%",
  },
} satisfies Meta<typeof MoveRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Decreased: Story = {};

export const Entered: Story = {
  args: {
    title: "베어링자산운용",
    subtitle: "9월 14일 공시",
    value: "새로 들어옴",
    valueTone: "up",
    valueSub: "지분 5.01%",
  },
};

export const LongTitle: Story = {
  args: { title: "CapitalResearchandManagementCompany" },
};
