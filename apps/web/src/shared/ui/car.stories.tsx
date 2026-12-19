import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./card";

import { Button } from "./button";

const meta = {
  title: "Shared UI/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Project overview</CardTitle>

        <CardDescription>Manage your team projects.</CardDescription>
      </CardHeader>

      <CardContent>
        <p className="text-sm">You currently have 3 active projects.</p>
      </CardContent>

      <CardFooter>
        <Button className="w-full">View projects</Button>
      </CardFooter>
    </Card>
  ),
};
