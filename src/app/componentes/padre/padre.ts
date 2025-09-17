import { Component } from '@angular/core';
import { Hijo } from '../hijo/hijo';

@Component({
  selector: 'app-padre',
  imports: [Hijo],
  templateUrl: './padre.html',
  styleUrl: './padre.css'
})
export class Padre {

  nombredelPadre: string = "Gabriel Lozano DAGA";

  saludoRecibido: string = "";
  
  recibirSaludo(saludo: string){
    this.saludoRecibido = saludo;

  }



}
