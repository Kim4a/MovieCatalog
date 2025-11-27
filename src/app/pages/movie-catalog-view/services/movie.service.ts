import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {MovieCard} from "../interfaces/interface";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  constructor(private http: HttpClient) {
  }

  getMovies(): Observable<MovieCard[]> {
    return this.http.get<MovieCard[]>("http://localhost:8000/movie");
  }
}
