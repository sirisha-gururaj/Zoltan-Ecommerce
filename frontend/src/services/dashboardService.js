import { supabase } from '../supabase'

export async function getDashboardStats() {

  // Products Count
  const { count: productsCount } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true })

  // Orders Count
  const { count: ordersCount } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })

  // Users Count
  const { count: usersCount } = await supabase
    .from('users')
    .select('*', { count: 'exact', head: true })

  // Revenue
  const { data: revenueData } = await supabase
    .from('orders')
    .select('total_amount')

  const revenue = revenueData?.reduce(
    (acc, item) => acc + item.total_amount,
    0
  )

  return {
    productsCount,
    ordersCount,
    usersCount,
    revenue,
  }
}