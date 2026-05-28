import { supabase } from '../supabase'

export async function addToWishlist(userId, productId) {

  const { data, error } = await supabase
    .from('wishlist')
    .insert([
      {
        user_id: userId,
        product_id: productId,
      },
    ])

  if (error) {
    console.log(error)
  }

  return data
}

export async function getWishlist(userId) {

  const { data, error } = await supabase
    .from('wishlist')
    .select(`
      id,
      product_id,
      products (*)
    `)
    .eq('user_id', userId)

  if (error) {
    console.log(error)
    return []
  }

  return data
}

export async function removeFromWishlist(id) {

  const { error } = await supabase
    .from('wishlist')
    .delete()
    .eq('id', id)

  if (error) {
    console.log(error)
  }
}