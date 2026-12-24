import type { Meta, StoryObj } from "@storybook/react-vite";
import { BackIcon } from "./BackIcon";
import { Navigator } from "./Navigator";

const meta = {
  component: Navigator,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Navigator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = {
  args: { title: "Blip" },
};

export const Back: Story = {
  args: { leading: <BackIcon /> },
};

export const BackTitle: Story = {
  args: { leading: <BackIcon />, title: "한솔케미칼 큰손 공시" },
};

export const LongTitle: Story = {
  args: {
    leading: <BackIcon />,
    title: "이름이 아주 긴 회사의 큰손 공시를 모아 보는 화면의 제목",
  },
};
