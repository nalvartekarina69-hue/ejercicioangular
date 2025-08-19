import { Component } from '@angular/core';
import { Productos } from '../productos';
@Component({
  selector: 'app-panel3',
  imports: [],
  templateUrl: './panel3.html',
  styleUrl: './panel3.css'
})
export class Panel3 {
 productos: Productos[]=[
  {
     id: 1,
    nombre: "CoolMist Jacket",
    cantidad: 18,
    precio: 56.99,
    precio2: 76.99,
    imagen: "img1.webp",
  },
  {
     id: 2,
    nombre: "Nimbus Lite Jacket",
    cantidad: 18,
    precio: 56.99,
    precio2: 76.99,
    imagen: "img2.webp",
  },
  {
     id: 3,
    nombre: "BreezeLayer Jacket",
    cantidad: 18,
    precio: 46.99,
    precio2: 76.99,
    imagen: "img3.webp",
  },
  {
     id: 4,
    nombre: "Nimbus Lite Jacket",
    cantidad: 18,
    precio: 66.99,
    precio2: 76.99,
    imagen: "img4.webp",
  }
 ]
 
}
