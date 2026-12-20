import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";

const meta = {
  title: "Shared UI/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    placeholder: "Enter your email",
    type: "email",
    "aria-label": "Email address",
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const WithValue: Story = {
  args: {
    defaultValue: "user@example.com",
  },
};

export const Invalid: Story = {
  args: {
    "aria-invalid": true,
    defaultValue: "invalid-email",
  },
};

export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter your password",
    "aria-label": "Password",
  },
};
