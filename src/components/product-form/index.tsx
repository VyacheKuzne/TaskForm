'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery, useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

import { Form } from '@/components/ui/form'
import { FormTabs } from './form-tabs'
import { FormActions } from './form-actions'
import { ProductFormSkeleton } from './form-skeleton'
import { ProductFormContextType } from './types'

import { productSchema, ProductFormValues } from '@/lib/validations/product-schema'
import { api } from '@/services/api'
import { Category, Unit } from '@/types/product'
import { generateCode } from '@/lib/utils'
import { useDebounce } from '@/hooks/use-debounce'

interface ProductFormProps {
  initialData?: Partial<ProductFormValues>
  cancelUrl?: string
}

export function ProductForm({ initialData, cancelUrl }: ProductFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [seoKeywords, setSeoKeywords] = useState<string[]>(initialData?.seo_keywords || [])
  const [selectedAddress, setSelectedAddress] = useState(initialData?.address || '')
  const debouncedAddress = useDebounce(selectedAddress, 1000)

  // Явно указываем тип для form
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      type: 'product',
      description_short: '',
      description_long: '',
      code: '',
      unit: 0,
      category: 0,
      cashback_type: 'lcard_cashback',
      seo_title: '',
      seo_description: '',
      seo_keywords: [],
      global_category_id: 0,
      marketplace_price: 0,
      chatting_percent: 4,
      address: '',
      latitude: undefined,
      longitude: undefined,
      ...initialData,
    },
  })

  // Загрузка категорий
  const { data: categories = [], isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await api.get('/categories/')
      return response.data
    },
    staleTime: 5 * 60 * 1000,
  })

  // Загрузка единиц измерения
  const { data: units = [], isLoading: unitsLoading } = useQuery<Unit[]>({
    queryKey: ['units'],
    queryFn: async () => {
      const response = await api.get('/units/')
      return response.data
    },
    staleTime: 5 * 60 * 1000,
  })

  // Мутация для создания товара
  const mutation = useMutation({
    mutationFn: async (data: ProductFormValues) => {
      const response = await api.post('/nomenclature/', data)
      return response.data
    },
    onSuccess: () => {
      toast.success('Товар успешно создан', {
        description: 'Карточка товара сохранена и опубликована',
      })
      if (cancelUrl) {
        router.push(cancelUrl)
      } else {
        router.push('/products')
      }
      router.refresh()
    },
    onError: (error: any) => {
      toast.error('Ошибка при создании товара', {
        description: error.response?.data?.message || 'Попробуйте позже',
      })
      setIsSubmitting(false)
    },
  })

  // Геокодирование адреса
  useEffect(() => {
    const geocodeAddress = async () => {
      if (!debouncedAddress) return

      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            debouncedAddress
          )}&limit=1`
        )
        const data = await response.json()
        
        if (data && data[0]) {
          form.setValue('latitude', parseFloat(data[0].lat))
          form.setValue('longitude', parseFloat(data[0].lon))
          toast.success('Координаты определены')
        }
      } catch (error) {
        console.error('Geocoding error:', error)
      }
    }

    geocodeAddress()
  }, [debouncedAddress, form])

  const handleAddKeyword = (keyword: string) => {
    if (!seoKeywords.includes(keyword)) {
      const newKeywords = [...seoKeywords, keyword]
      setSeoKeywords(newKeywords)
      form.setValue('seo_keywords', newKeywords)
    }
  }

  const handleRemoveKeyword = (keyword: string) => {
    const newKeywords = seoKeywords.filter(k => k !== keyword)
    setSeoKeywords(newKeywords)
    form.setValue('seo_keywords', newKeywords)
  }

  const handleGenerateCode = () => {
    const name = form.getValues('name')
    if (name) {
      const code = generateCode(name)
      form.setValue('code', code)
      toast.success('Артикул сгенерирован')
    } else {
      toast.error('Сначала введите название товара')
    }
  }

  const handleCancel = () => {
    if (cancelUrl) {
      router.push(cancelUrl)
    } else {
      router.back()
    }
  }

  // Явно типизируем onSubmit
  const onSubmit = async (data: ProductFormValues) => {
    setIsSubmitting(true)
    try {
      await mutation.mutateAsync(data)
    } catch (error) {
      console.error('Submit error:', error)
    }
  }

  const context: ProductFormContextType = {
    form,
    categories,
    units,
    isSubmitting,
    seoKeywords,
    setSeoKeywords,
    onAddKeyword: handleAddKeyword,
    onRemoveKeyword: handleRemoveKeyword,
    onGenerateCode: handleGenerateCode,
    selectedAddress,
    setSelectedAddress,
  }

  if (categoriesLoading || unitsLoading) {
    return <ProductFormSkeleton />
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormTabs context={context} />
        <FormActions isSubmitting={isSubmitting} onCancel={handleCancel} />
      </form>
    </Form>
  )
}