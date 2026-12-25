import type { Meta, StoryObj } from "@storybook/react-vite";
import { NotificationPreview } from "./NotificationPreview";

const meta = {
  component: NotificationPreview,
  args: {
    app: "Blip",
    time: "지금",
    title: "한솔케미칼 · 국민연금공단이 지분을 줄였어요",
    body: "10.86%가 됐어요. 10월 2일에 올라온 공시예요.",
  },
} satisfies Meta<typeof NotificationPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
