import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, buttonClass } from "./Button";

const meta = {
  component: Button,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  args: { children: "다시 시도" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Inline: Story = {
  args: { variant: "secondary", display: "inline" },
};

export const AsLink: Story = {
  render: () => (
    <a
      href="#"
      className={buttonClass({ variant: "secondary", display: "inline" })}
    >
      종목 찾기
    </a>
  ),
};
