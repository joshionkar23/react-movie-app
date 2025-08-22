import React from 'react';
import { Controller, Control, FieldErrors, FieldName, FieldError, FieldValues } from 'react-hook-form';
import './css/MovieForm.css';

interface MovieFormProps {
  control: Control<any>;
  errors: FieldErrors<any>;
  onSubmit: () => void;
  onReset: () => void;
}

const MovieForm: React.FC<MovieFormProps> = ({ control, errors, onSubmit, onReset }) => {
  return (
    <form onSubmit={onSubmit} className="movie-form" noValidate>
      <div className="movie-form-row">
        <label>
          Title
          <Controller
            name="name"
            control={control}
            rules={{ required: 'Title is required' }}
            render={({ field }) => (
              <>
                <input {...field}/>
                {errors?.name && <p className="error">{errors?.name.message?.toString()}</p>}
              </>
            )}
          />
        </label>
        <label>
          Release Date
          <Controller
            name="releaseYear"
            control={control}
            rules={{ required: 'Release date is required' }}
            render={({ field }) => (
              <>
                <input type="date" {...field} />
                {errors?.releaseYear && <p className="error">{errors.releaseYear.message?.toString()}</p>}
              </>
            )}
          />
        </label>
      </div>
      <div className="movie-form-row">
        <label>
          Movie URL
          <Controller
            name="imageUrl"
            control={control}
            rules={{ required: 'Image URL is required' }}
            render={({ field }) => (
              <>
                <input {...field} />
                {errors?.imageUrl && <p className="error">{errors.imageUrl.message?.toString()}</p>}
              </>
            )}
          />
        </label>
        <label>
          Rating
          <Controller
            name="rating"
            control={control}
            rules={{
              required: 'Rating is required',
              min: { value: 0, message: 'Minimum rating is 0' },
              max: { value: 10, message: 'Maximum rating is 10' },
            }}
            render={({ field }) => (
              <>
                <input type="number" step="0.1" {...field} />
                {errors?.rating && <p className="error">{errors.rating.message?.toString()}</p>}
              </>
            )}
          />
        </label>
      </div>
      <div className="movie-form-row">
        <label>
          Genre
          <Controller
            name="genre"
            control={control}
            rules={{ required: 'Genre is required' }}
            render={({ field }) => (
              <>
                <input {...field} />
                {errors?.genre && <p className="error">{errors.genre.message?.toString()}</p>}
              </>
            )}
          />
        </label>
        <label>
          Runtime
          <Controller
            name="duration"
            control={control}
            rules={{ required: 'Runtime is required' }}
            render={({ field }) => (
              <>
                <input {...field} />
                {errors?.duration && <p className="error">{errors.duration.message?.toString()}</p>}
              </>
            )}
          />
        </label>
      </div>
      <div className="movie-form-row movie-form-overview">
        <label>
          Overview
          <Controller
            name="description"
            control={control}
            rules={{ required: 'Description is required' }}
            render={({ field }) => (
              <>
                <textarea {...field} />
                {errors?.description && <p className="error">{errors.description.message?.toString()}</p>}
              </>
            )}
          />
        </label>
      </div>
      <div className="movie-form-buttons">
        <button type="button" onClick={onReset}>Reset</button>
        <button type="submit">Submit</button>
      </div>
    </form>
  );
};

export default MovieForm;