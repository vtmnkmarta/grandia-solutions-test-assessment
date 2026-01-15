export default async function handler(
  req: unknown,
  res: { status: (code: number) => { json: (data: unknown) => unknown }; setHeader: (key: string, value: string) => void }
) {
  try {
    const response = await fetch(
      "http://makeup-api.herokuapp.com/api/v1/products.json"
    );

    if (!response.ok) {
      return res.status(response.status).json({
        error: `API returned ${response.status}`,
      });
    }

    const data = await response.json();
    res.setHeader("Cache-Control", "max-age=3600");
    return res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching products:", error);
    return res.status(500).json({ error: "Failed to fetch products" });
  }
}
