import type { Meta, StoryObj } from "@storybook/react-vite";
import { ListRow } from "./ListRow";

const meta = {
  component: ListRow,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  args: {
    title: "국민연금공단",
    subtitle: "2026년 10월 신고",
    value: "10.86%",
  },
} satisfies Meta<typeof ListRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongTitle: Story = {
  args: { title: "CapitalResearchandManagementCompany", value: "5.05%" },
};

export const TitleOnly: Story = {
  args: { subtitle: undefined, value: undefined },
};

export const ChangeDown: Story = {
  args: {
    subtitle: "10월 2일 공시",
    value: "1.03%p 줄임",
    valueTone: "down",
    valueSub: "지분 10.86%",
  },
};

export const ChangeUp: Story = {
  args: {
    title: "베어링자산운용",
    subtitle: "9월 14일 공시",
    value: "새로 들어옴",
    valueTone: "up",
    valueSub: "지분 5.01%",
  },
};

export const WithChevron: Story = {
  args: {
    title: "한솔케미칼",
    subtitle: "014680 · 코스피",
    value: undefined,
    chevron: true,
  },
};
