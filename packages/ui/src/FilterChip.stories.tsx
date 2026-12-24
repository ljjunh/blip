import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilterChip } from "./FilterChip";

const meta = {
  component: FilterChip,
  args: { children: "기관·외국인 17" },
} satisfies Meta<typeof FilterChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: { selected: true },
};

export const Row: Story = {
  render: () => (
    <div className="flex gap-2">
      <FilterChip selected>전체 27</FilterChip>
      <FilterChip>기관·외국인 17</FilterChip>
      <FilterChip>오너 쪽 10</FilterChip>
    </div>
  ),
};
