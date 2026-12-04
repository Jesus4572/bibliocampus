import { Component, inject } from '@angular/core';
import { PrestamoService } from '../../servicios/prestamo-service';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  protected prestamos = inject(PrestamoService);  
  
  nombre:string = "Victor M.";
  rol:string = "ESTUDIANTE";
}
