import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { BrowserRouter } from 'react-router-dom';
import AddMovieForm from '../components/AddMovieForm';

export default {
  title: 'Components/AddMovieForm',
  component: AddMovieForm,
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    )
  ],
} as Meta;

const Template: StoryFn<typeof AddMovieForm> = (args: any) => <AddMovieForm {...args} />;

export const Default = Template.bind({});
Default.args = {};