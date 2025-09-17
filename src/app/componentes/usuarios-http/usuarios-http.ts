import { Component } from '@angular/core';
import { Users } from '../../services/users/users';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-usuarios-http',
  imports: [FormsModule],
  templateUrl: './usuarios-http.html',
  styleUrl: './usuarios-http.css'
})
export class UsuariosHTTP {
  public listUser: any;
  public usuarioIndividual: any;
  public userId = 8;

    constructor (
      private _usuarioService: Users,
      private route: ActivatedRoute
    ) { 
      console.log("Componente de Usuarios HTTP cargado");

    }
    

    ngOnInit(){

      
      this.route.paramMap.subscribe(params => {
        let id = params.get("id");
        this.userId = parseInt(id ?? "8");
        console.log(id);
      })
      this.buscarUsuario();
      //this.listUser = this._usuarioService.getUser();

      this._usuarioService.getUsers().subscribe({
        //funcion para acceder a la data 
        //next para capturar el resultado  
        next: (resultado) => {
          this.listUser = resultado;

          console.log(this.listUser.data);
        },
        //error para que detecte el posible error
        error: (error) => {
          console.log(error);
        },

        complete: () => {
          console.log("Peticion del listado de usarios completada")
        }

      });
      
    }


    buscarUsuario(){
      this._usuarioService.getUser(this.userId).subscribe({
        next: (resultado: any) => {
          this.usuarioIndividual = resultado.data;
        },
        error: (error) => console.log(error),
        complete: () => console.log("Peticion de usuario individual completa")
        
      })
    }

    guardarUsuario(){
      let nuevoUsuario = {
        name: "Gabriel",
        job: "Desarrollador web"
      };

      this._usuarioService.createUser(nuevoUsuario).subscribe(respuesta => {
        console.log("Usuario creado correctamente", respuesta)
      })
    }

}
