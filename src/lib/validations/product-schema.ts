import { z } from 'zod'

export const productSchema = z.object({
  name: z
    .string()
    .min(3, 'Название должно содержать минимум 3 символа')
    .max(255, 'Название слишком длинное')
    .trim(),
  
  type: z.enum(['product', 'service', 'digital'], {
    required_error: 'Выберите тип товара',
  }),
  
  description_short: z
    .string()
    .min(10, 'Краткое описание должно содержать минимум 10 символов')
    .max(500, 'Краткое описание слишком длинное')
    .trim(),
  
  description_long: z
    .string()
    .min(30, 'Полное описание должно содержать минимум 30 символов')
    .trim(),
  
  code: z
    .string()
    .min(1, 'Артикул обязателен')
    .regex(/^[A-Z0-9-]+$/, 'Артикул может содержать только заглавные буквы, цифры и дефис'),
  
  unit: z
    .number({
      required_error: 'Выберите единицу измерения',
      invalid_type_error: 'Выберите единицу измерения',
    })
    .positive('Выберите единицу измерения'),
  
  category: z
    .number({
      required_error: 'Выберите категорию',
      invalid_type_error: 'Выберите категорию',
    })
    .positive('Выберите категорию'),
  
  cashback_type: z.enum(['percent', 'const', 'no_cashback', 'lcard_cashback'], {
    required_error: 'Выберите тип кэшбэка',
  }),
  
  seo_title: z
    .string()
    .max(255, 'SEO заголовок слишком длинный')
    .optional()
    .default(''),
  
  seo_description: z
    .string()
    .max(500, 'SEO описание слишком длинное')
    .optional()
    .default(''),
  
  seo_keywords: z
    .array(z.string())
    .max(20, 'Максимум 20 ключевых слов')
    .optional()
    .default([]),
  
  global_category_id: z
    .number({
      required_error: 'Выберите глобальную категорию',
    })
    .positive('Выберите глобальную категорию'),
  
  marketplace_price: z
    .number({
      required_error: 'Укажите цену',
      invalid_type_error: 'Цена должна быть числом',
    })
    .positive('Цена должна быть положительной')
    .min(1, 'Минимальная цена 1 рубль'),
  
  chatting_percent: z
    .number()
    .min(0, 'Процент не может быть меньше 0')
    .max(100, 'Процент не может быть больше 100')
    .optional()
    .default(4),
  
  address: z
    .string()
    .optional()
    .default(''),
  
  latitude: z
    .number()
    .min(-90, 'Широта должна быть в диапазоне -90 до 90')
    .max(90, 'Широта должна быть в диапазоне -90 до 90')
    .optional(),
  
  longitude: z
    .number()
    .min(-180, 'Долгота должна быть в диапазоне -180 до 180')
    .max(180, 'Долгота должна быть в диапазоне -180 до 180')
    .optional(),
})

export type ProductFormValues = z.infer<typeof productSchema>