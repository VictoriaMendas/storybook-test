import type { Meta, StoryObj } from "@storybook/react";
import Toast from "./Toast";

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
};

export default meta;

type Story = StoryObj<typeof Toast>;

export const Info: Story = {
  args: {
    message: "This is an info toast!",
    type: "info",
    duration: 3000,
  },
};

export const Success: Story = {
  args: {
    message: "Operation completed successfully!",
    type: "success",
    duration: 3000,
  },
};

export const Error: Story = {
  args: {
    message: "Something went wrong!",
    type: "error",
    duration: 3000,
  },
};

export const WithCloseButton: Story = {
  args: {
    message: "You can close me manually!",
    type: "warning",
    duration: 5000,
    showCloseButton: true,
  },
};
