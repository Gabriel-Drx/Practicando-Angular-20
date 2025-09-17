import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-carrito',
  imports: [FormsModule],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class Carrito {
    nombreTienda: string= "Mi tienda";
    cantidadProductos : number = 0;
    precioBase: number = 37;
    totalCarrito: number = 0;
    notificacion: string = '';
    contadorLimiteCupon: number = 0;

    ngOnInit(){
      this.comprobarNotificacion();
    }

    ngDoCheck(){
      console.log("Comprobando dom del componente");
      
    }

    addProducto(){

      //Esto permite agregar a la cantida de productos que ya hay 1 
      this.cantidadProductos += 1;
      this.totalCarrito += 37; 
      console.log(`Nuevo Producto agregado. Precio total actual ${this.totalCarrito}`);
      this.comprobarNotificacion();
    }
    // ESTA FUNCION PERMITE AGREGAR 5 PRODUCTOS AL CARRITO
    add5Productos(){
      this.cantidadProductos += 5;
      this.totalCarrito += (this.precioBase * 5);
      console.log(`5 Nuevos Productos agregados. Precio total actual ${this.totalCarrito}`);
      this.comprobarNotificacion();
    }
// ESTA FUNCION PERMITE ELIMINAR 1 PRODUCTO DEL CARRITO
    deleteProducto(){
      if(this.cantidadProductos >= 1){
      this.cantidadProductos -= 1;
      this.totalCarrito -= this.precioBase;
      console.log(`Producto eliminado. Precio total actual ${this.totalCarrito}`);
      this.comprobarNotificacion();
      }
    }
// ESTA FUNCION PERMITE VACIAR EL CARRITO
    vaciarCarrito(){
      this.cantidadProductos = 0;
      this.totalCarrito = 0;
      console.log(`Carrito vaciado. Precio total actual ${this.totalCarrito}`);
      this.comprobarNotificacion();
    }

    descuento(){
      if(this.totalCarrito > 0 && this.contadorLimiteCupon <= 0){
      this.contadorLimiteCupon = 1; // Evitar aplicar el descuento más de una vez
      this.totalCarrito *= 0.8;
      this.totalCarrito = parseFloat(this.totalCarrito.toFixed(2)); // Redondear a 2 decimales
      console.log(`Carrito con descuento. Precio total actual ${this.totalCarrito}`);
      this.comprobarNotificacion();
      }
    }

    comprobarNotificacion(){
      console.log("Comprobando notificaciones");
      let limitePrecio = 177;

      if(this.totalCarrito > limitePrecio){
        this.notificacion = `Has llegado al precio de ${limitePrecio} euros`;
      
      }else{
        this.notificacion = '';
      }
    }
}
