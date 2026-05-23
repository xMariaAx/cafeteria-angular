import { Injectable } from '@angular/core';

/**
 * Interfaz que define cómo es un post.
 * En TypeScript usamos interfaces para describir la "forma" de los objetos.
 */
export interface Post {
  id: number;
  titulo: string;
  descripcion: string;
  destacado: boolean;
  fecha: Date;
}

/**
 * Servicio que mantiene la lista de posts del blog.
 * Los servicios en Angular sirven para compartir datos y lógica
 * entre varios componentes.
 *
 * Aquí los posts solo viven en memoria (se pierden al recargar).
 * Para esta práctica es suficiente.
 */
@Injectable({
  providedIn: 'root'
})
export class PostService {

  // Lista interna de posts (privada para que solo este servicio la modifique)
  private posts: Post[] = [
    {
      id: 1,
      titulo: 'Nuevo café de Etiopía',
      descripcion: 'Acabamos de recibir nuestro nuevo lote de café Yirgacheffe. Notas afrutadas y aroma a flores.',
      destacado: true,
      fecha: new Date('2026-05-10')
    },
    {
      id: 2,
      titulo: 'Horario especial de verano',
      descripcion: 'Desde el 1 de junio abrimos hasta las 23:00 los viernes y sábados. ¡Ven a disfrutar de las noches!',
      destacado: false,
      fecha: new Date('2026-05-15')
    }
  ];

  // Contador para asignar IDs únicos a los posts nuevos
  private siguienteId = 3;

  /**
   * Devuelve todos los posts ordenados por fecha (más recientes primero).
   */
  obtenerPosts(): Post[] {
    return [...this.posts].sort((a, b) =>
      b.fecha.getTime() - a.fecha.getTime()
    );
  }

  /**
   * Añade un nuevo post a la lista.
   * @param titulo Título del post
   * @param descripcion Texto descriptivo del post
   */
  agregarPost(titulo: string, descripcion: string): void {
    const nuevoPost: Post = {
      id: this.siguienteId++,
      titulo: titulo,
      descripcion: descripcion,
      destacado: false,
      fecha: new Date()
    };
    this.posts.push(nuevoPost);
  }

  /**
   * Elimina un post de la lista buscándolo por su ID.
   * @param id ID del post a eliminar
   */
  eliminarPost(id: number): void {
    this.posts = this.posts.filter(post => post.id !== id);
  }

  /**
   * Marca o desmarca un post como destacado.
   * @param id ID del post a destacar
   */
  alternarDestacado(id: number): void {
    const post = this.posts.find(p => p.id === id);
    if (post) {
      post.destacado = !post.destacado;
    }
  }
}
