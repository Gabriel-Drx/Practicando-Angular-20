import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Users {

  public apiUrl: string;

  constructor(private http: HttpClient) { 
    this.apiUrl = "https://reqres.in/";
  }

  getUsers(){
// recordar siempre poner la key si utilizas esta pagina
    const headers = new HttpHeaders({
      'x-api-key': 'reqres-free-v1'
    });

    //Metodos hattp

    //Get - sacar datos del backend
    // post - para guardar datos en el servidor
    // put - actualizar recursos
    // DELETE - BORRAR RECURSOS
    console.log("Ejecutando peticion http");
    return this.http.get(this.apiUrl + "api/users?page=1", { headers });
  }
  getUser(userId:number){
  
    const headers = new HttpHeaders({
      'x-api-key': 'reqres-free-v1'
    });
    
  return this.http.get(this.apiUrl + "api/users/" +userId, { headers });
  }


  createUser(usuario: any){
  //recordatorio, siempre que vas a utilizar datos de la api
  // copias este codigo que esta aqui de bajo y agregar el header
     const headers = new HttpHeaders({
      'Content-Type': "aplication/jason",
      'x-api-key': 'reqres-free-v1'
    });
  

  return this.http.post(this.apiUrl + "api/users", usuario, { headers });
  }
}
