export const formatOrder = (order) => ({
  id: order._id.toString(),
  orderNumber: order.orderNumber,
  date: order.createdAt.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }),
  status: order.status,
  total: order.total,
  items: order.items.map((item) => ({
    name: item.name,
    qty: item.qty,
    price: item.price,
  })),
  shippingAddress: order.shippingAddress,
  createdAt: order.createdAt,
});
