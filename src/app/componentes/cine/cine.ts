import { Component } from '@angular/core';
import { Pelicula } from '../../models/pelicula';
import { FormsModule } from '@angular/forms';
import { NgStyle } from '@angular/common';
import { Peliculas } from '../../services/peliculas/peliculas';
@Component({
  selector: 'app-cine',
  imports: [FormsModule, NgStyle],
  templateUrl: './cine.html',
  styleUrl: './cine.css'
})
export class Cine {

    public titulo: string;
    public peliculas: Array<Pelicula>;

    //Para trabajr con formulario y binding bidireccional
    public mi_pelicula: string = "";
    public pelisSinDatos: string[]  = [];
    public color: string = "#FFFFFF";

    constructor(
      private peliculaService: Peliculas
    ){

      

      this.titulo = "Modelos";
      this.peliculas = this.peliculaService.getPeliculas();

    }

    ngOnInit(){
      console.log(this.peliculas);

      this.peliculas[1].titulo = "Batman Begins";

      this.peliculaService.saludoServicio();
    
    }
    /*
    ngDoCheck(){
      console.log(this.mi_pelicula);
    }

    */

    showPelicula(){
      alert(this.mi_pelicula);
    }
//agregar un elemento en la vista principal
    addPelicula(){
      //this.pelisSinDatos.push(this.mi_pelicula);
      let identificador = this.peliculas[this.peliculas.length-1].id + 1;
      let nuevaPelicula = new Pelicula(identificador, this.mi_pelicula);
      
      
      this.peliculas.push(nuevaPelicula);
    }

    borrarPeli(indice:number){
      this.peliculas.splice(indice, 1);
    }

    haciendoFoco(){
      console.warn("Estas dentro del input de peliculas");
    }

    saliendodelFoco(){
      console.warn("Estas fuera del input de peliculas");
    }

    pulsandoTeclas(event: KeyboardEvent){
      console.info("Estas pulsando una tecla: "+event.key);
    }
}
