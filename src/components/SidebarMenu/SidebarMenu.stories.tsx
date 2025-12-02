import type { Meta, StoryObj } from "@storybook/react";
import SidebarMenu from "./SidebarMenu";

const meta: Meta<typeof SidebarMenu> = {
  title: "Components/SidebarMenu",
  component: SidebarMenu,
  argTypes: {
    onClose: { action: "closed" },
  },
};

export default meta;

type Story = StoryObj<typeof SidebarMenu>;

export const OneLevel: Story = {
  args: {
    open: true,
    items: [{ label: "Home" }, { label: "About" }, { label: "Contact" }],
  },
};

export const TwoLevels: Story = {
  args: {
    open: true,
    items: [
      { label: "Dashboard" },
      {
        label: "Products",
        children: [
          { label: "Phones" },
          { label: "Laptops" },
          { label: "Accessories" },
        ],
      },
      {
        label: "Services",
        children: [{ label: "Delivery" }, { label: "Support" }],
      },
    ],
  },
};
