import { useState } from "react";
import type { Meta, StoryFn } from "@storybook/react";
import SidebarMenu from "./SidebarMenu";

export default {
  title: "Navigation/SidebarMenu",
  component: SidebarMenu,
} as Meta;

// -------------------------------
// 1-level menu
// -------------------------------
export const OneLevel: StoryFn = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(!open)}>Toggle Menu</button>

      <SidebarMenu
        open={open}
        onClose={() => setOpen(false)}
        onToggle={() => setOpen(false)}
        items={[
          { label: "Home", icon: "🏠" },
          { label: "Products", icon: "📦" },
          { label: "Settings", icon: "⚙" },
        ]}
      />
    </>
  );
};

export const TwoLevels: StoryFn = () => {
  const [open, setOpen] = useState(true);

  return (
    <>
      <button onClick={() => setOpen(!open)}>Toggle Menu</button>

      <SidebarMenu
        open={open}
        onClose={() => setOpen(false)}
        onToggle={() => setOpen(false)}
        items={[
          { label: "Home", icon: "🏠" },
          {
            label: "Products",
            icon: "📦",
            children: [
              { label: "Phones", icon: "📱" },
              { label: "Laptops", icon: "💻" },
              { label: "Accessories", icon: "🎧" },
            ],
          },
          {
            label: "Settings",
            icon: "⚙",
            children: [
              { label: "Account", icon: "👤" },
              { label: "Security", icon: "🔐" },
            ],
          },
        ]}
      />
    </>
  );
};
