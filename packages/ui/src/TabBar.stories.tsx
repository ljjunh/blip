import type { Meta, StoryObj } from "@storybook/react-vite";
import { HomeIcon } from "./HomeIcon";
import { StarIcon } from "./StarIcon";
import { TabBar, TabBarItem } from "./TabBar";
import { UserIcon } from "./UserIcon";

const meta = {
  component: TabBar,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof TabBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HomeSelected: Story = {
  args: {
    children: (
      <>
        <TabBarItem icon={<HomeIcon />} label="홈" selected />
        <TabBarItem icon={<StarIcon />} label="관심" />
        <TabBarItem icon={<UserIcon />} label="설정" />
      </>
    ),
  },
};

export const WatchlistSelected: Story = {
  args: {
    children: (
      <>
        <TabBarItem icon={<HomeIcon />} label="홈" />
        <TabBarItem icon={<StarIcon />} label="관심" selected />
        <TabBarItem icon={<UserIcon />} label="설정" />
      </>
    ),
  },
};
