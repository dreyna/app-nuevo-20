import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-usuario',
  imports: [CommonModule],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css'
})
export class Usuario {

  titulo = "Angular 20";
  usuarios =['Jose', 'Lucas', 'Maria', 'Jonas'];
}
