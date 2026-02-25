import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Navbar } from "./navbar/navbar";
import { Home } from "./home/home";
import { MoviesList } from './movies-list/movies-list';

@Component({
  selector: 'app-root',
  imports: [Navbar, Home, MoviesList, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('UGC');
}
