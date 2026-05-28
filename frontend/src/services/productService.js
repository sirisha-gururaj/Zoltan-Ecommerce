import { supabase } from '../supabase'

export async function getProducts() {

  const { data, error } = await supabase
    .from('products')
    .select('*')

  if (error) {
    console.log(error)
    return []
  }

  return data
}

export async function addProduct(productData) {

  const { data, error } = await supabase
    .from('products')
    .insert([productData])

  if (error) {
    console.log(error)
    return null
  }

  return data
}

export async function deleteProduct(id) {

  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)

  if (error) {
    console.log(error)
  }
}