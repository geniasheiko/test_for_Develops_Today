import type { Meta, StoryObj } from '@storybook/react';
import { Sidebar } from './Sidebar';
import { useState } from 'react';

const meta: Meta<typeof Sidebar> = {
  title: 'Components/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],

  decorators: [
    (Story) => (
      <div
        style={{
          position: 'relative',
          height: '500px',
          width: '400px',
          border: '1px solid #ccc',
          overflow: 'hidden',
          background: '#f8f8f8',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

const Template = (args: any) => {
  const [isMenuOpen, setIsMenuOpen] = useState(true);
  return (
    <Sidebar
      {...args}
      isCollapsed={isMenuOpen}
      onClose={() => setIsMenuOpen(false)}
    />
  );
};

export const OneLevel: Story = {
  render: Template,
  args: {
    items: [
      { title: 'Home', link: '/' },
      { title: 'About us', link: '/about' },
      { title: 'Contact', link: '/contact' },
    ],
  },
};

export const TwoLevel: Story = {
  render: Template,
  args: {
    items: [
      {
        title: 'News',
        children: [
          { title: 'Politic' },
          { title: 'Society' },
          { title: 'Crime' },
        ],
      },
      {
        title: 'Settings',
        children: [
          { title: 'Profile' },
          {
            title: 'Account',
            children: [{ title: 'Password' }, { title: 'Billing' }],
          },
        ],
      },
    ],
  },
};

export const TwoLevelMenuOpen: Story = {
  render: (args) => {
    // const [openItems, setOpenItems] = useState(["News", "Account"]);
    return <Sidebar {...args} />;
  },
  args: {
    items: [
      { title: 'Home', link: '/' },
      { title: 'About us', link: '/about' },
      { title: 'Contact', link: '/contact' },
    ],
  },
  name: 'Two Levels (Click to Open/Closed)',
};
