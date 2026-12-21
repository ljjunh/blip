import type { Meta, StoryObj } from "@storybook/react-vite";
import { ListRow } from "./ListRow";

const meta = {
  component: ListRow,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  args: {
    title: "국민연금공단",
    subtitle: "2026년 10월 신고",
    value: "10.86%",
  },
} satisfies Meta<typeof ListRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongTitle: Story = {
  args: { title: "CapitalResearchandManagementCompany", value: "5.05%" },
};

export const TitleOnly: Story = {
  args: { subtitle: undefined, value: undefined },
};
