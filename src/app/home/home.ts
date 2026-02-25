import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Observable } from 'rxjs';

import { MoviesApi } from '../services/movies-api';
import { Movie } from '../models/movie';
import { MovieCard } from './movie-card/movie-card';

@Component({
  selector: 'app-home',
  imports: [AsyncPipe, DatePipe, MovieCard],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class Home {
  private readonly moviesApi = inject(MoviesApi);
  movies$: Observable<Movie[]> = this.moviesApi.getMovies();
}
