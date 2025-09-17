import { Injectable } from '@angular/core';
import { Pelicula } from '../../models/pelicula';

@Injectable({
  providedIn: 'root'
})
export class Peliculas {

  public peliculas: Array<Pelicula>;
  constructor(){
        this.peliculas = [
        new Pelicula(1,"El Padrino", "Drama", "Francis Ford Coppola", 1972, "Netflix", true),
        new Pelicula(2,"Inception", "Ciencia Ficción", "Christopher Nolan", 2010, "Amazon Prime", true),
        new Pelicula(3,"Interstellar", "Ciencia Ficción", "Christopher Nolan", 2014, "HBO Max", true),
        new Pelicula(4,"The Dark Knight", "Acción", "Christopher Nolan", 2008, "HBO Max", false),
        new Pelicula(5,"Pulp Fiction", "Crimen", "Quentin Tarantino", 1994, "Netflix", true),
        new Pelicula(6,"Forrest Gump", "Drama", "Robert Zemeckis", 1994, "Amazon Prime", false),
        new Pelicula(7,"The Matrix", "Ciencia Ficción", "The Wachowskis", 1999, "HBO Max", true),
        new Pelicula(8,"The Shawshank Redemption", "Drama", "Frank Darabont", 1994, "Netflix", false),
        new Pelicula(9,"The Godfather Part II", "Drama", "Francis Ford Coppola", 1974, "Amazon Prime", true),
        new Pelicula(10,"The Lord of the Rings: The Return of the King", "Fantasía", "Peter Jackson", 2003, "HBO Max", false)
      ];
  }

  getPeliculas(): Array<Pelicula>{
    return this.peliculas;
  }
  
  
  
  
  
  
  saludoServicio(){
    console.log("Hola desde el servicio de peliculas");
  }





}
