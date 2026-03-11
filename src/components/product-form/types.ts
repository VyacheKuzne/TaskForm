
import { UseFormReturn } from 'react-hook-form'
import { ProductFormValues } from '@/lib/validations/product-schema'
import { Category, Unit } from '@/types/product'

export interface ProductFormContextType {
  form: UseFormReturn<ProductFormValues>
  categories: Category[]
  units: Unit[]
  isSubmitting: boolean
  seoKeywords: string[]
  setSeoKeywords: (keywords: string[]) => void
  onAddKeyword: (keyword: string) => void
  onRemoveKeyword: (keyword: string) => void
  onGenerateCode: () => void
  selectedAddress: string
  setSelectedAddress: (address: string) => void
}

export interface TabComponentProps {
  context: ProductFormContextType
}