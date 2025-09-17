import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
//import { Producto } from './componentes/producto/producto';
//import { Usuario } from './componentes/usuario/usuario';
import { Venta } from './componentes/venta/venta';
import { config } from './models/config';
import { Cine } from './componentes/cine/cine';
import { Carrito } from './componentes/carrito/carrito';
import { CarritoSignals } from './componentes/carrito-signals/carrito-signals';
import { Padre } from './componentes/padre/padre';
import { UsuariosHTTP } from "./componentes/usuarios-http/usuarios-http";



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TutorialAngular20')
  
  titulo = config.title;
  descripcion = config.descripcion;
}

