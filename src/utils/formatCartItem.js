export const formatCartItem = (item) => ({
  id: item.product.toString(),
  title: item.title,
  price: item.price,
  image: item.image,
  quantity: item.quantity,
});
