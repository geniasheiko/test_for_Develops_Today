import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from "./Toast";
import { useState } from "react";

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["success", "error", "info", "warning"],
    },
    duration: { control: "number" },
    closable: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Toast>;

const Template = (args: any) => {
  const [visable, setVisable] = useState(false);

  return (
    <div style={{ padding: "40px" }}>
      <button
        style={{
          background: "#8a5cff",
          color: "#fff",
          border: "none",
          padding: "8px 16px",
          borderRadius: "4px",
          cursor: "pointer",
        }}
        onClick={() => setVisable(true)}
      >
        Show Toast
      </button>
      {visable && <Toast {...args} onClose={() => setVisable(false)} />}
    </div>
  );
};

export const Info: Story = {
  render: (args) => <Template {...args} />,
  args: {
    message: "This is an info toast",
    type: "info",
    duration: 5000,
  },
};

export const Success: Story = {
  render: (args) => <Template {...args} />,
  args: {
    message: "Request send successful",
    type: "success",
    duration: 3000,
  },
};

export const Warning: Story = {
  render: (args) => <Template {...args} />,
  args: {
    message: "Warning!!",
    type: "warning",
    duration: 6000,
  },
};

export const Closable: Story = {
  render: (args) => <Template {...args} />,
  args: {
    message: "Closable toast",
    type: "info",
    duration: 7000,
    closable: true,
  },
};

export const Error: Story = {
  render: (args) => <Template {...args} />,
  args: {
    message: "Error!!!",
    type: "error",
    duration: 5000,
    closable: true,
  },
};
