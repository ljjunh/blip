import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardSkeleton } from "./CardSkeleton";
import { Skeleton } from "./Skeleton";

const meta = {
  component: CardSkeleton,
  decorators: [
    (Story) => (
      <div className="w-90">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CardSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    eyebrow: "돈을 벌고 있나요?",
    children: <Skeleton className="h-18 w-full" />,
  },
};
