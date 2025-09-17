import { Component } from '@angular/core';
import { Pelicula } from '../pelicula/pelicula';
import { NgClass, NgStyle } from '@angular/common';

@Component({
  selector: 'app-venta',
  imports: [Pelicula, NgClass, NgStyle],
  templateUrl: './venta.html',
  styleUrl: './venta.css'
})
export class Venta {

    public colorear: boolean = true;
    public mostrar: string = "no";

}
