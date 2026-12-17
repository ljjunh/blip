import type { Meta, StoryObj } from "@storybook/react-vite";
import { DataRow } from "./DataRow";

const meta = {
  component: DataRow,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  args: { label: "영업이익", value: "1,562억 원" },
} satisfies Meta<typeof DataRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    labelSub: "본업으로 번 돈",
    valueSub: "274억 원 늘었어요",
    valueSubTone: "up",
  },
};

export const Down: Story = {
  args: {
    labelSub: "본업으로 번 돈",
    valueSub: "274억 원 줄었어요",
    valueSubTone: "down",
  },
};

export const ValueOnly: Story = {};

export const LongLabel: Story = {
  args: {
    label: "주당 현금배당금을 순이익으로 나눈 비율",
    labelSub: "번 돈 중에 배당으로 준 비율",
    value: "97조 1,467억 원",
    valueSub: "30조 9,537억 원 늘었어요",
    valueSubTone: "up",
  },
};
