export const getUsers = async () => {
  const peticion = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await peticion.json();
  return data;
}

export const getUserById = async (id) => {
  const peticion = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (peticion.status === 404) {
    return null;
  }
  const data = await peticion.json();
  return data;
}
