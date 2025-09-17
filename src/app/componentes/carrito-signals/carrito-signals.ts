import { Component, Signal } from '@angular/core';
import { signal, computed, effect  } from '@angular/core';
@Component({
  selector: 'app-carrito-signals',
  imports: [],
  templateUrl: './carrito-signals.html',
  styleUrl: './carrito-signals.css'
})
export class CarritoSignals {
   nombreTienda= signal("Mi Tienda");
    cantidadProductos = signal(0);
    precioBase = signal(37);
    totalCarrito = signal(0);
    notificacion = signal('');
    contadorLimiteCupon = signal(0);


    constructor(){
      effect(() => {
        this.comprobarNotificacion();
      });

      effect(() => {
        console.log("El nombre de la tienda ahora ha cambiado: ", this.nombreTienda());
      });
    }

     addProducto(){

      //Esto permite agregar a la cantida de productos que ya hay 1 
      this.cantidadProductos.update (cantidad => cantidad + 1);
      this.totalCarrito.update(total => total + this.precioBase());
      console.log(`Nuevo Producto agregado. Precio total actual ${this.totalCarrito()}`);
    
    }

      // ESTA FUNCION PERMITE AGREGAR 5 PRODUCTOS AL CARRITO
    add5Productos(){
      this.cantidadProductos.update (cantidad => cantidad + 5);
      this.totalCarrito.update(total => total + (this.precioBase() * 5));
      console.log(`5 Nuevos Productos agregados. Precio total actual ${this.totalCarrito()}`);
   
    }
// ESTA FUNCION PERMITE ELIMINAR 1 PRODUCTO DEL CARRITO
    deleteProducto(){
      if(this.cantidadProductos() >= 1){
      this.cantidadProductos.update(cantidad => cantidad - 1);
      this.totalCarrito.update(total => total - this.precioBase());
      console.log(`Producto eliminado. Precio total actual ${this.totalCarrito()}`);
      
      }
    }
// ESTA FUNCION PERMITE VACIAR EL CARRITO
    vaciarCarrito(){
      this.cantidadProductos.set(0);
      this.totalCarrito.set(0);
      console.log(`Carrito vaciado. Precio total actual ${this.totalCarrito()}`);
      this.comprobarNotificacion();
    }

    descuento(){
      if(this.totalCarrito() > 0 && this.contadorLimiteCupon() <= 0){
      this.contadorLimiteCupon.set(1); // Evitar aplicar el descuento más de una vez
      this.totalCarrito.update(total => total * 0.8);
      this.totalCarrito.update(total => parseFloat(this.totalCarrito().toFixed(2))); // Redondear a 2 decimales
      console.log(`Carrito con descuento. Precio total actual ${this.totalCarrito()}`);
    
      }
    }


       comprobarNotificacion(){
      console.log("Comprobando notificaciones");
      let limitePrecio = 177;

      if(this.totalCarrito() > limitePrecio){
        this.notificacion.set(`Has llegado al precio de ${limitePrecio} euros`);

      }else{
        this.notificacion.set('');
      }
    }
}
































  /*
  contador = signal(20);
  incremento = signal(1);
  contadorX3 = computed(() => this.contador() * 3);

  aumentar(){
    //this.contador.set(this.contador() + 1);
    this.contador.update(contadorActual => contadorActual + this.incremento());
  }

  ngOnInit(){
    console.log("La aplicacion ha cargado");
  }

  ngDoCheck(){
    console.log("Se ha detectado un cambio en el componente");
  }
}
*/