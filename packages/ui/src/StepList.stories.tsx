import type { Meta, StoryObj } from "@storybook/react-vite";
import { StepList } from "./StepList";

const meta = {
  component: StepList,
  args: {
    steps: [
      "아래 버튼을 눌러 기기 설정을 열어요",
      "'알림 허용'을 켜요",
      "Blip으로 돌아오면 알림이 켜져요",
    ],
  },
} satisfies Meta<typeof StepList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
