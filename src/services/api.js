const GATEWAY_URL = "http://localhost:8090";
const RECO_URL = "http://localhost:8300";

export async function likeMovie(movieId) {
  return fetch(`${GATEWAY_URL}/user-service/users/1/like`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ movieId }),
  });
}

export async function addToFavorites(movieId) {
  return fetch(`${GATEWAY_URL}/user-service/users/1/favorite`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ movieId }),
  });
}

export async function getRecommendations() {
  const res = await fetch(`${RECO_URL}/recommendations/1`);
  return res.json();
}

export async function getUserActions() {
  const res = await fetch(`${GATEWAY_URL}/user-service/users/1/actions`);
  return res.json();
}