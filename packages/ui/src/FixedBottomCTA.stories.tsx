import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { FixedBottomCTA } from "./FixedBottomCTA";
import { TextButton } from "./TextButton";

const meta = {
  component: FixedBottomCTA,
  parameters: { layout: "fullscreen" },
  args: { children: <Button>큰손이 움직이면 알림 받기</Button> },
} satisfies Meta<typeof FixedBottomCTA>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTextButton: Story = {
  args: {
    children: <Button>알림 받기</Button>,
    secondary: <TextButton>다음에 할게요</TextButton>,
  },
};
