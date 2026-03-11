'use client'

import { ProductForm } from '@/components/product-form'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function CreateProductPage() {
  return (
    <div className="container mx-auto py-10 px-4 max-w-5xl">
      <div className="mb-8">
        <Link href="/products">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            К списку товаров
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Создание нового товара</h1>
        <p className="text-muted-foreground mt-2">
          Заполните все необходимые поля для создания карточки товара
        </p>
      </div>

      <div className="bg-card rounded-lg shadow-sm p-6">
        {/* Используем cancelUrl вместо onCancel */}
        <ProductForm cancelUrl="/products" />
      </div>
    </div>
  )
}