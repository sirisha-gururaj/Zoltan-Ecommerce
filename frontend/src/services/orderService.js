import { supabase } from '../supabase'

export async function placeOrder(userId, cartItems, total) {

  // Create Order
  const { data: orderData, error: orderError } = await supabase
    .from('orders')
    .insert([
      {
        user_id: userId,
        total_amount: total,
        status: 'Pending',
      },
    ])
    .select()
    .single()

  if (orderError) {
    console.log(orderError)
    return
  }

  // Create Order Items
  const orderItems = cartItems.map((item) => ({
    order_id: orderData.id,
    product_id: item.products.id,
    quantity: item.quantity,
    price: item.products.price,
  }))

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems)

  if (itemsError) {
    console.log(itemsError)
    return
  }

  // Clear Cart
  const { error: cartError } = await supabase
    .from('cart')
    .delete()
    .eq('user_id', userId)

  if (cartError) {
    console.log(cartError)
  }

  return orderData
}

export async function getOrders(userId) {

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.log(error)
    return []
  }

  return data
}