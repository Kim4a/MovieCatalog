import {Component, Input, Output, EventEmitter} from '@angular/core';
import {Genre, MovieCard} from "../movie-catalog-view/interfaces/interface";

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrl: './movie-card.component.scss'
})
export class MovieCardComponent {
  @Input() movie!: MovieCard;
  @Output() showDialog = new EventEmitter<void>();

  visible: boolean = false;

  onClickShowDialog() {
    this.visible = true;
  }

  getGenresString(genres: Genre[]): string {
    return genres.map(genre => genre.name).join(', ');
  }
}
