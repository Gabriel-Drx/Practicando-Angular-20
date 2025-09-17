import { Component } from '@angular/core';
import { Venta } from '../venta/venta';
import { UpperCasePipe, LowerCasePipe, DatePipe, TitleCasePipe } from '@angular/common';
import { Producto } from '../producto/producto';
import { CambiaLetrasPipe } from '../../pipes/cambia-letras-pipe';


@Component({
  selector: 'app-usuario',
  imports: [CambiaLetrasPipe,Venta, Producto, UpperCasePipe, LowerCasePipe, DatePipe, TitleCasePipe],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css'
})
export class Usuario {

  web = "https://www.youtube.com/"

  redirigir = false;

  marcasPadel = [
    {id:1, nombre: "Siux"}, 
    {id:2, nombre: "Kombat"},
    {id:3, nombre: "Bullpadel"},
    {id:4, nombre: "Head"},
    {id:5, nombre: "Adidas"},
    {id:6, nombre: "Starvite"}
  ]

  usuario = {
    id: 1,
    nombre: "Gabriel Lozano",
    nick: "Droxus",
    rol: "us"
  }

  fecha = new Date(2030, 12, 25)

  ngOnInit(){
    this.marcasPadel= [];
  }

  cambioRedireccion(){
    if(this.redirigir == false){
      this.redirigir = true;
    }else{
      this.redirigir = false;
    }
    
  }
}
