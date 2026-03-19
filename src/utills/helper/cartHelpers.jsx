export function addToCart(cart, productId){
const existing = cart.find(item => item.id === productId);
if(existing)
return cart.map(item => item.id === productId ? {...item, quantity = item.quantity +1}:item )

return [...cart, {productId,quantity: 1}]
}