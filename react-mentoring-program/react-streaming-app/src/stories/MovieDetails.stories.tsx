import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import MovieDetails from '../components/MovieDetails';

export default {
  title: 'MovieDetails',
  component: MovieDetails,
} as Meta;

const Template: StoryFn<typeof MovieDetails> = (args) => <MovieDetails {...args} />;

export const Default = Template.bind({});
Default.args = {
  movie: {
    imageUrl: 'https://example.com/poster.jpg',
    name: 'Inception',
    releaseYear: '2010',
    rating: '8.8',
    duration: '2h 28m',
    description: 'A mind-bending thriller by Christopher Nolan.'
  }
};