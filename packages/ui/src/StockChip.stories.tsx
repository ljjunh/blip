import type { Meta, StoryObj } from "@storybook/react-vite";
import { StockChip } from "./StockChip";

const meta = {
  component: StockChip,
  args: { name: "한솔케미칼" },
} satisfies Meta<typeof StockChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongName: Story = {
  args: { name: "지에프씨생명과학" },
};

export const Row: Story = {
  render: () => (
    <div className="flex w-90 gap-2 overflow-x-auto">
      <StockChip name="한솔케미칼" />
      <StockChip name="삼성전자" />
      <StockChip name="에코프로" />
      <StockChip name="지에프씨생명과학" />
    </div>
  ),
};
