import type { Meta, StoryObj } from "@storybook/react-vite";
import { Info, AlertCircle } from "lucide-react";

import { Alert, AlertTitle, AlertDescription } from "./alert";

const meta = {
  title: "Shared UI/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Alert>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Alert className="w-80">
      <Info />

      <AlertTitle>Verification required</AlertTitle>

      <AlertDescription>Please verify your email address.</AlertDescription>
    </Alert>
  ),
};

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" className="w-80">
      <AlertCircle />

      <AlertTitle>Login failed</AlertTitle>

      <AlertDescription>Invalid email or password.</AlertDescription>
    </Alert>
  ),
};
