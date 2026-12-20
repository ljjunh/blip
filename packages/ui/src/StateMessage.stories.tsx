import type { Meta, StoryObj } from "@storybook/react-vite";
import { StateMessage } from "./StateMessage";

const meta = {
  component: StateMessage,
  decorators: [
    (Story) => (
      <div className="w-90">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StateMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "지금은 정보를 불러올 수 없어요",
    description: "인터넷 연결을 확인한 뒤 다시 시도해 볼 수 있어요.",
  },
};

export const TwoLines: Story = {
  args: {
    title: "이 종목을 찾지 못했어요",
    description: "종목코드를 다시 확인하거나\n이름으로 찾아볼 수 있어요.",
  },
};
