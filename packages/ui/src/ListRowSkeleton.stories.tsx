import type { Meta, StoryObj } from "@storybook/react-vite";
import { ListRowSkeleton } from "./ListRowSkeleton";

const meta = {
  component: ListRowSkeleton,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ListRowSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValue: Story = {
  args: { value: true },
};
