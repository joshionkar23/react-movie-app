import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SortControl from '../components/SortControl';

export default {
  title: 'SortControl',
  component: SortControl,
} as Meta;

const Template: StoryFn<typeof SortControl> = (args) => <SortControl {...args} />;

export const Default = Template.bind({});
Default.args = {
  selectedValue: 'releaseDate',
  onChange: (value: string) => alert(`Selected: ${value}`)
};