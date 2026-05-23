import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostService, Post } from '../../services/post.service';

/**
 * Componente del Blog (Ejercicio 4).
 *
 * Pequeño sistema de gestión de contenido (CMS):
 *  - Formulario para crear nuevos posts (título + descripción).
 *  - Cada post se muestra como una "post card".
 *  - Permite eliminar posts y marcarlos como destacados.
 *
 * Usa FormsModule para el binding de doble sentido [(ngModel)],
 * que es la forma más sencilla de gestionar formularios en Angular.
 */
@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent implements OnInit {

  // Lista de posts que se muestra en pantalla
  posts: Post[] = [];

  // Variables para el formulario de nuevo post (binding con [(ngModel)])
  nuevoTitulo = '';
  nuevaDescripcion = '';

  // Mensaje de éxito al añadir un post
  mensajeExito = '';

  constructor(private postService: PostService) {}

  /**
   * Se ejecuta al cargar el componente: pedimos al servicio
   * la lista de posts existentes.
   */
  ngOnInit(): void {
    this.cargarPosts();
  }

  /**
   * Refresca la lista de posts desde el servicio.
   */
  cargarPosts(): void {
    this.posts = this.postService.obtenerPosts();
  }

  /**
   * Maneja el envío del formulario de nuevo post.
   * Valida que los campos no estén vacíos antes de añadir.
   */
  enviarFormulario(): void {
    // Validación básica
    if (!this.nuevoTitulo.trim() || !this.nuevaDescripcion.trim()) {
      return;
    }

    // Añadimos el post a través del servicio
    this.postService.agregarPost(
      this.nuevoTitulo.trim(),
      this.nuevaDescripcion.trim()
    );

    // Refrescamos la lista y limpiamos el formulario
    this.cargarPosts();
    this.nuevoTitulo = '';
    this.nuevaDescripcion = '';

    // Mostramos un mensaje de éxito que se borra a los 3 segundos
    this.mensajeExito = '¡Publicación añadida correctamente!';
    setTimeout(() => this.mensajeExito = '', 3000);
  }

  /**
   * Elimina un post pidiendo confirmación al usuario.
   * @param post El post a eliminar
   */
  eliminarPost(post: Post): void {
    if (confirm(`¿Seguro que quieres eliminar "${post.titulo}"?`)) {
      this.postService.eliminarPost(post.id);
      this.cargarPosts();
    }
  }

  /**
   * Marca o desmarca un post como destacado.
   * @param post El post a destacar
   */
  destacarPost(post: Post): void {
    this.postService.alternarDestacado(post.id);
    this.cargarPosts();
  }
}
