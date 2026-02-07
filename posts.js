export const getPostsByUser = async (userId) => {
  const peticion = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
  const data = await peticion.json();
  return data;
}

export const createPostForUser = async (userId, title, body) => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, title, body })
  });
  const data = await res.json();
  return data;
}

export const createCommentForPost = async (postId, name, email, body) => {
  const res = await fetch('https://jsonplaceholder.typicode.com/comments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ postId, name, email, body })
  });
  const data = await res.json();
  return data;

}

export const updatePost = async (postId, title, body) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, body })
  });
  const data = await res.json();
  return data;
}


export {

}