import { inject, Injectable } from '@angular/core';
import { LIBROS } from '../data/libros';
import { Libro } from '../modelos/libro';
import { Observable } from 'rxjs/internal/Observable';
import { of } from 'rxjs/internal/observable/of';
import { HttpClient, HttpParams } from '@angular/common/http';
import { API_URL } from '../api';

@Injectable({
  providedIn: 'root',
})
export class LibroService {
    private http = inject(HttpClient);
    // Copia del arreglo original de libros
    constructor(){
        console.log('LibroService creado');
  }

  //Listar
    listar(terminoBusqueda:string = '' ): Observable<Libro[]> { 
        const temp = terminoBusqueda.toLowerCase(); 
        let params = new HttpParams();
        if (temp) {
            params = params.set('q', temp);
        }

        return this.http.get<Libro[]>(`${API_URL}/libros`, {params});  
    }
    obtener(id:number):Observable<Libro> {
    return this.http.get<Libro>(`${API_URL}/libros/${id}`);
    }
}
