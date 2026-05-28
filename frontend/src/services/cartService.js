import { supabase } from '../supabase'

export async function addToCart(userId, productId) {

  const { data: existingItem } = await supabase
    .from('cart')
    .select('*')
    .eq('user_id', userId)
    .eq('product_id', productId)
    .single()

  if (existingItem) {

    const { error } = await supabase
      .from('cart')
      .update({
        quantity: existingItem.quantity + 1,
      })
      .eq('id', existingItem.id)

    if (error) {
      console.log(error)
    }

    return
  }

  const { error } = await supabase
    .from('cart')
    .insert([
      {
        user_id: userId,
        product_id: productId,
        quantity: 1,
      },
    ])

  if (error) {
    console.log(error)
  }
}

export async function getCart(userId) {

  const { data, error } = await supabase
    .from('cart')
    .select(`
      id,
      quantity,
      products (*)
    `)
    .eq('user_id', userId)

  if (error) {
    console.log(error)
    return []
  }

  return data
}

export async function removeFromCart(id) {

  const { error } = await supabase
    .from('cart')
    .delete()
    .eq('id', id)

  if (error) {
    console.log(error)
  }
}

export async function updateCartQuantity(id, quantity) {

  const { error } = await supabase
    .from('cart')
    .update({
      quantity,
    })
    .eq('id', id)

  if (error) {
    console.log(error)
  }
}