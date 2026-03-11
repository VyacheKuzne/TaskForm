'use client'

import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText } from 'lucide-react'
import { TabComponentProps } from './types'

export function DescriptionTab({ context }: TabComponentProps) {
  const { form } = context

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <FileText className="h-5 w-5" />
          Описание товара
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField
          control={form.control}
          name="description_short"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Краткое описание</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Краткое описание товара (до 500 символов)"
                  className="resize-none min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormDescription className="flex justify-between">
                <span>Будет отображаться в карточке товара</span>
                <span className={field.value.length > 450 ? 'text-yellow-500' : ''}>
                  {field.value.length}/500
                </span>
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description_long"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Полное описание</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Подробное описание товара, характеристики, особенности"
                  className="min-h-[250px]"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Подробное описание для страницы товара
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  )
}