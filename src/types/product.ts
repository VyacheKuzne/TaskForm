export interface Product {
  name: string
  type: 'product' | 'service' | 'digital'
  description_short: string
  description_long: string
  code: string
  unit: number
  category: number
  cashback_type: 'lcard_cashback' | 'no_cashback' | 'fixed'
  seo_title?: string
  seo_description?: string
  seo_keywords?: string[]
  global_category_id: number
  marketplace_price: number
  chatting_percent?: number
  address?: string
  latitude?: number
  longitude?: number
}

export interface Category {
  id: number
  name: string
  parent_id?: number
  children?: Category[]
}

export interface Unit {
  id: number
  name: string
  abbreviation: string
}

export interface ApiResponse<T> {
  data: T
  status: number
  message?: string
}