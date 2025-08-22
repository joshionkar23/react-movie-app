import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import EditMovieForm from '../components/EditMovieForm';
import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom';

export default {
  title: 'Components/EditMovieForm',
  component: EditMovieForm,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/123/edit']}>
        <Routes>
          <Route path=":movieId/edit" element={<Story />} />
        </Routes>
      </MemoryRouter>
    ),
  ],
} as Meta;

const Template: StoryFn<typeof EditMovieForm> = (args: any) => <EditMovieForm {...args} />;

export const Default = Template.bind({});
Default.args = {};