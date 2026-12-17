import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar";

const meta = {
  component: Avatar,
  args: { name: "한솔케미칼" },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Size24: Story = {
  args: { size: 24 },
};

export const Size40: Story = {
  args: { size: 40 },
};

export const Size48: Story = {
  args: { size: 48 },
};
