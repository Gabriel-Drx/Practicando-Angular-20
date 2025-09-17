import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-hijo',
  imports: [],
  templateUrl: './hijo.html',
  styleUrl: './hijo.css'
})
export class Hijo {
  nombredelHijo: string = "Enrique";
 @Input() elNombreDeMiPapa: string = "";

  @Output() saludoDelHijo = new EventEmitter();


 enviarSaludo(){
  this.saludoDelHijo.emit("Hola que tal estas padre?? saludos !!");
 }
}
