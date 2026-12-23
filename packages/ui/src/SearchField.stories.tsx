import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchField } from "./SearchField";

const meta = {
  component: SearchField,
  decorators: [
    (Story) => (
      <div className="w-90">
        <Story />
      </div>
    ),
  ],
  args: {
    value: "",
    placeholder: "종목 이름이나 코드로 찾기",
    "aria-label": "종목 찾기",
    onChange: () => {},
    onClear: () => {},
  },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Typing: Story = {
  args: { value: "한솔" },
};
