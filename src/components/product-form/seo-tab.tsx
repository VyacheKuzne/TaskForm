'use client'

import { useState } from 'react'
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, X, Globe } from 'lucide-react'
import { TabComponentProps } from './types'

export function SeoTab({ context }: TabComponentProps) {
  const { form, seoKeywords, onAddKeyword, onRemoveKeyword } = context
  const [keywordInput, setKeywordInput] = useState('')

  const handleAddKeyword = () => {
    if (keywordInput.trim()) {
      onAddKeyword(keywordInput.trim())
      setKeywordInput('')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Globe className="h-5 w-5" />
          SEO настройки
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField
          control={form.control}
          name="seo_title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>SEO заголовок</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Заголовок для поисковых систем" 
                  className="h-11"
                  {...field} 
                />
              </FormControl>
              <FormDescription>
                Если не указан, будет использовано название товара
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="seo_description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>SEO описание</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Описание для поисковых систем"
                  className="resize-none min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Мета-описание для поисковой выдачи
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormItem>
          <FormLabel>SEO ключевые слова</FormLabel>
          <div className="flex gap-2">
            <Input
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
              placeholder="Введите ключевое слово"
              className="h-11"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleAddKeyword()
                }
              }}
            />
            <Button 
              type="button" 
              onClick={handleAddKeyword}
              className="shrink-0 h-11"
            >
              <Plus className="h-4 w-4 mr-2" />
              Добавить
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {seoKeywords.map((keyword) => (
              <Badge key={keyword} variant="secondary" className="px-3 py-1 text-sm">
                {keyword}
                <button
                  type="button"
                  onClick={() => onRemoveKeyword(keyword)}
                  className="ml-2 hover:text-destructive focus:outline-none"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {seoKeywords.length === 0 && (
              <p className="text-sm text-muted-foreground">
                Добавьте ключевые слова для лучшей индексации
              </p>
            )}
          </div>
        </FormItem>
      </CardContent>
    </Card>
  )
}