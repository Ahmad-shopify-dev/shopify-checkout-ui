const JSONPLACEHOLDER_BASE_URL = "https://jsonplaceholder.typicode.com";

export async function fetchJsonPlaceholderPosts(limit = 5) {
  const response = await fetch(
    `${JSONPLACEHOLDER_BASE_URL}/posts?_limit=${limit}`,
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch posts: ${response.status}`);
  }

  return response.json();
}

export async function fetchJsonPlaceholderUsers(limit = 5) {
  const response = await fetch(
    `${JSONPLACEHOLDER_BASE_URL}/users?_limit=${limit}`,
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.status}`);
  }

  return response.json();
}
