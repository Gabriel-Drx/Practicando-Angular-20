import { Component } from '@angular/core';
import { Pelicula}  from '../pelicula/pelicula';


@Component({
  selector: 'app-producto',
  imports: [Pelicula],
  templateUrl: './producto.html',
  styleUrl: './producto.css'
})
export class Producto {

  public nombre: string;
  public marca: string;
  public precio: number
  public descripcion: string;
 
   public mostrar_peliculas: boolean = true;

  constructor(){
    this.nombre = "Pc portatil";
    this.marca = "Razer";
    this.descripcion = "Este portatil es muy potente";
    this.precio = 500



    console.log("Se logro cargar el componente"); 

  }

  ngOnInit(){
    console.log("El componente es aincializado");
  }

  ngAfterViewInit(){
    console.log("La vista esta cargada");
  }

  ngDoCheck(){
    console.log("Componente actualizado");
  }

  cambiarNombre(){
    this.nombre = "Laptop Asus 117h";
  }

//ocultar un objeto en tu web 
  ocultarPeliculas(valor: boolean){
    this.mostrar_peliculas = valor;
  }

}
