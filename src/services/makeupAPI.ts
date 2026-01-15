const BASE_URL =
  typeof window !== "undefined" && window.location.hostname !== "localhost"
    ? "/api/products"
    : "http://makeup-api.herokuapp.com/api/v1/products.json";

function wait(delay: number) {
  return new Promise(resolve => {
    setTimeout(resolve, delay);
  });
}

export const getProducts = async () => {
  await wait(300);
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products")
  };

  const data = await response.json();

  return data;
}