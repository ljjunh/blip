import type { Meta, StoryObj } from "@storybook/react-vite";
import { DataRowSkeleton } from "./DataRowSkeleton";

const meta = {
  component: DataRowSkeleton,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DataRowSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValueSub: Story = {
  args: { valueSub: true },
};

export const WithBothSubs: Story = {
  args: { labelSub: true, valueSub: true },
};
