import { getUsers } from './users.js';
import { getPostsByUser, createPostForUser, createCommentForPost,updatePost } from './posts.js';
import { getUserById } from './users.js';

const run = async () => {
  // Solicitud 1: GET lista completa de usuarios
  const users = await getUsers();
  console.log('Solicitud 1 - Usuarios:', users);

  // Solicitud 2: GET usuario específico
  const user = await getUserById(2);
  console.log('Solicitud 2 - Usuario:', user);

  // Solicitud 3: GET posts del usuario
  const posts = await getPostsByUser(user.id);
  console.log('Solicitud 3 - Posts:', posts);

  // Solicitud 4: POST crear publicación
  const newPost = await createPostForUser(user.id, 'Mi nuevo título', 'Contenido de la publicación');
  console.log('Solicitud 4 - Nueva publicación:', newPost);

  // Solicitud 5: POST crear comentario
  if (newPost?.id) {
    const newComment = await createCommentForPost(newPost.id, 'Alumno', 'alumno@mail.com', 'Excelente publicación');
    console.log('Solicitud 5 - Nuevo comentario:', newComment);
  } else console.log('Solicitud 5 - No se creó comentario: id ausente');
  //Update Post
  const updatedPost = await updatePost(newPost.id, 'Título actualizado', 'Contenido actualizado de la publicación');
  console.log('Solicitud 6 - Publicación actualizada:', updatedPost);
}

run();