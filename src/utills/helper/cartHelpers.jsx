export function addToCart(cart, product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing)
        return cart.map(item => item.id === product.id ? { ...item, quantity : item.quantity + 1 } : item)

    return [...cart, { ...product, quantity: 1 }]
}
export function increaseItem(cart, productId) {
    return cart.map(item => item.id === productId ? { ...item, quantity: item.quantity + 1 } : item)
}
export function decreaseItem(cart, productId) {

    return cart.map(item => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item).filter(item => item.quantity > 0)

}