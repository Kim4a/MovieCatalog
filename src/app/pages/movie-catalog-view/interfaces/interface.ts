export interface MovieCard{
  id: number;
  title: string;
  image: string;
  releaseYear: number;
  ageLimit: number;
  genres: Genre[];
  rate: number;
  country: string;
  description: string;
}

export interface Genre{
  id: number;
  name: string;
}
