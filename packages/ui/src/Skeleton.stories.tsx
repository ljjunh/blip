import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./Skeleton";

const meta = {
  component: Skeleton,
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Title: Story = {
  args: { className: "h-6.5 w-55" },
};

export const Block: Story = {
  args: { className: "h-18 w-80" },
};

export const Round: Story = {
  args: { className: "size-12", round: true },
};
