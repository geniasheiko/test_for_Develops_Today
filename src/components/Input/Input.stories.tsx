import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";
import { useState } from "react";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["text", "password", "number"],
    },
    clearable: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

const Template = (args: any) => {
  const [value, setValue] = useState("");

  return <Input {...args} value={value} onChange={setValue} />;
};

export const Text: Story = {
  render: (args) => <Template {...args} />,
  args: {
    label: "Text input",
    placeholder: "Enter text...",
    type: "text",
  },
};

export const PasswordWithClear: Story = {
  render: (args) => <Template {...args} />,
  args: {
    label: "Password (clearable)",
    placeholder: "Enter password...",
    type: "password",
    clearable: true,
  },
};

export const Number: Story = {
  render: (args) => <Template {...args} />,
  args: {
    label: "Number input",
    placeholder: "Enter number...",
    type: "number",
  },
};

export const ClearableText: Story = {
  render: (args) => <Template {...args} />,
  args: {
    label: "Clearable input",
    placeholder: "Type something...",
    clearable: true,
  },
};
