import { Component, inject, Input } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Observable } from 'rxjs';

import { Movie } from '../models/movie';
import { MoviesApi } from '../services/movies-api';

@Component({
  selector: 'app-movies-list',
  imports: [AsyncPipe, DatePipe,],
  templateUrl: './movies-list.html',
  styleUrl: './movies-list.scss',
})
export class MoviesList {
  @Input({ required: true }) movie!: Movie
  private readonly moviesApi = inject(MoviesApi);
  movies$: Observable<Movie[]> = this.moviesApi.getMovies();
}
