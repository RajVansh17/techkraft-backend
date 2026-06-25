export const formatProduct = (product) => ({
  id: product._id.toString(),
  title: product.title,
  price: product.price,
  image: product.image,
  details: product.details || "Product Details:",
});
