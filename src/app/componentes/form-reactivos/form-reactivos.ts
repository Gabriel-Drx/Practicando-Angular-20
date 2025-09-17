import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-reactivos',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './form-reactivos.html',
  styleUrl: './form-reactivos.css'
})
export class FormReactivos {


    formulario = new FormGroup({

      nombre: new FormControl('', [
        Validators.required,
        Validators.minLength(3)
      ]),
      email: new FormControl("", [
        Validators.required,
        Validators.email
      ]),
      edad: new FormControl("", [
        Validators.required,
        Validators.min(18)
      ]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(6)
      ])

    });

    onSubmit(){
      if(this.formulario.valid){
        
        console.info("Formulario esta enviado: ", this.formulario.value)

      }else{
        console.warn("Formulario NO valido !!")
      }
    }

}
