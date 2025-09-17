import { Component } from '@angular/core';

@Component({
  selector: 'app-pelicula',
  imports: [],
  templateUrl: './pelicula.html',
  styleUrl: './pelicula.css'
})
export class Pelicula {

    ngOnInit(){
      console.log("El componjente de pelicula esta arracado");
    }

    ngOnDestroy(){
      console.log("El componente de pelicula ha sido eliminado ");
    }
}
