import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import DeleteDialog from '../components/DeleteDialog';

export default {
  title: 'Components/DeleteDialog',
  component: DeleteDialog,
} as Meta;

const Template: StoryFn<typeof DeleteDialog> = (args) => <DeleteDialog {...args} />;

export const Default = Template.bind({});
Default.args = {
  onClose: () => {
    alert('Closed the dialog');
  },
  onConfirm: () => {
    alert('Deleted the movie');
  },
};