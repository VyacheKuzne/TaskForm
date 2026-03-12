'use client'

import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Tag } from 'lucide-react'
import { TabComponentProps } from './types'

export function MainInfoTab({ context }: TabComponentProps) {
  const { form, categories, units, onGenerateCode } = context

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Tag className="h-5 w-5" />
          Основная информация
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">Название товара</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Например: Смартфон Galaxy S23 Ultra" 
                  className="h-11"
                  {...field} 
                />
              </FormControl>
              <FormDescription>
                Название должно быть уникальным и понятным покупателю
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Артикул</FormLabel>
                <div className="flex gap-2">
                  <FormControl>
                    <Input placeholder="ART-001" {...field} />
                  </FormControl>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          type="button" 
                          variant="outline"
                          onClick={onGenerateCode}
                          className="shrink-0"
                        >
                          Сгенерировать
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Сгенерировать артикул на основе названия</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Тип товара</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Выберите тип" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="product">Товар</SelectItem>
                    <SelectItem value="service">Услуга</SelectItem>
                    <SelectItem value="digital">Цифровой товар</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Категория</FormLabel>
                <Select 
                  onValueChange={(value: string) => {
                    if (value) {
                      field.onChange(parseInt(value, 10))
                    }
                  }}
                  value={field.value?.toString() ?? ""}
                >
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Выберите категорию" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id.toString()}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormDescription>
                  Выберите категорию товара
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="unit"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Единица измерения</FormLabel>
                <Select 
                  onValueChange={(value: string) => {
                    if (value) {
                      field.onChange(parseInt(value, 10))
                    }
                  }}
                  value={field.value?.toString() ?? ""}
                >
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Выберите единицу" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {units.map((unit) => (
                      <SelectItem key={unit.id} value={unit.id.toString()}>
                        {unit.name} ({unit.abbreviation})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormDescription>
                  В чем измеряется товар
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="global_category_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Глобальная категория</FormLabel>
              <Select 
                onValueChange={(value: string) => {
                  if (value) {
                    field.onChange(parseInt(value, 10))
                  }
                }}
                value={field.value?.toString() ?? ""}
              >
                <FormControl>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Выберите глобальную категорию" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="127">Электроника</SelectItem>
                  <SelectItem value="128">Одежда</SelectItem>
                  <SelectItem value="129">Дом и сад</SelectItem>
                  <SelectItem value="130">Спорт</SelectItem>
                  <SelectItem value="131">Красота</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>
                Глобальная категория для кросс-платформенной синхронизации
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  )
}