import type { Meta, StoryObj } from "@storybook/react";
import Input from "./Input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  argTypes: {
    onChange: { action: "changed" },
  },
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Text: Story = {
  args: {
    type: "text",
    placeholder: "Enter text...",
  },
};

export const TextClearable: Story = {
  args: {
    type: "text",
    placeholder: "Clearable text...",
    clearable: true,
  },
};

export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter password...",
  },
};

export const PasswordClearable: Story = {
  args: {
    type: "password",
    placeholder: "Password with clear",
    clearable: true,
  },
};

export const Number: Story = {
  args: {
    type: "number",
    placeholder: "Enter number...",
  },
};

export const NumberClearable: Story = {
  args: {
    type: "number",
    placeholder: "Number with clear",
    clearable: true,
  },
};
