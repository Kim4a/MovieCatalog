import { Component } from '@angular/core';
import { map, Observable} from 'rxjs';
import {MovieCard} from "./interfaces/interface";
import {MovieService} from "./services/movie.service";



@Component({
  selector: 'app-movie-catalog-view',
  templateUrl: './movie-catalog-view.component.html',
  styleUrl: './movie-catalog-view.component.scss'
})
export class MovieCatalogViewComponent {
  movies$: Observable<MovieCard[]>;
  searchMovie: string = '';
  filteredMovies$: Observable<MovieCard[]>;

  constructor(private movieService: MovieService) {
    this.movies$ = this.movieService.getMovies();
    this.filteredMovies$ = this.movies$;
  }

  onSearch(): void {
    this.filteredMovies$ = this.movies$.pipe(
      map(movies =>
        movies.filter(movie =>
          movie.title.toLowerCase().startsWith(this.searchMovie.toLowerCase())
        )
      )
    );
  }
}
