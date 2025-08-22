import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import MovieTile from '../components/MovieTile';

export default {
  title: 'MovieTile',
  component: MovieTile,
} as Meta;

const Template: StoryFn<typeof MovieTile> = (args) => <MovieTile {...args} />;

export const Default = Template.bind({});
Default.args = {
  movie: {
    id: '1',
    imageUrl: 'https://example.com/poster.jpg',
    name: 'Inception',
    releaseYear: '2010',
    genres: ['Action', 'Sci-Fi']
  },
  onClick: () => alert('Movie clicked'),
  onDelete: () => alert('Delete clicked'),
  onEdit: () => alert('Delete clicked')
};