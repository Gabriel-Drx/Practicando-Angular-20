import { Routes } from '@angular/router';
import { Producto } from './componentes/producto/producto';
import { Cine } from './componentes/cine/cine';
import { Usuario } from './componentes/usuario/usuario';
import { Venta } from './componentes/venta/venta';
import { Carrito } from './componentes/carrito/carrito';
import { CarritoSignals } from './componentes/carrito-signals/carrito-signals';
import { Padre } from './componentes/padre/padre';
import { Pelicula } from './componentes/pelicula/pelicula';
import { UsuariosHTTP } from './componentes/usuarios-http/usuarios-http';
import { Pagina404 } from './componentes/pagina404/pagina404';
import { Formularios } from './componentes/formularios/formularios';
import { FormReactivos } from './componentes/form-reactivos/form-reactivos';

export const routes: Routes = [

//esto sirve para tener uns vista predeterminada y deficinir las rutas
    {path: "inicio", component: Producto},
    {path: "componentes", component: Producto},
    {path: "ciclo", component: Pelicula},
    {path: "plantillas", component: Usuario},
    {path: "directivas", component: Venta},
    {path: "modelos", component: Cine},
    {path: "carrito", component: Carrito},
    {path: "signals", component: CarritoSignals},
    {path: "comunicacion", component: Padre},
    {path: "servicios/:id", component: UsuariosHTTP},
    {path: "servicios", component: UsuariosHTTP},
    {path: "formulario", component: Formularios},
    {path: "formularios-reactivos", component: FormReactivos},
    {path: "**", component: Pagina404 }



];
