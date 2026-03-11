'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tag, FileText, Hash, Globe, MapPin } from 'lucide-react'
import { MainInfoTab } from './main-info-tab'
import { DescriptionTab } from './description-tab'
import { PriceTab } from './price-tab'
import { SeoTab } from './seo-tab'
import { LocationTab } from './location-tab'
import { ProductFormContextType } from './types'

interface FormTabsProps {
  context: ProductFormContextType
}

export function FormTabs({ context }: FormTabsProps) {
  return (
    <Tabs defaultValue="main" className="w-full">
      <TabsList className="grid w-full grid-cols-5">
        <TabsTrigger value="main" className="flex items-center gap-2">
          <Tag className="h-4 w-4" />
          <span className="hidden sm:inline">Основное</span>
        </TabsTrigger>
        <TabsTrigger value="description" className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          <span className="hidden sm:inline">Описание</span>
        </TabsTrigger>
        <TabsTrigger value="price" className="flex items-center gap-2">
          <Hash className="h-4 w-4" />
          <span className="hidden sm:inline">Цена</span>
        </TabsTrigger>
        <TabsTrigger value="seo" className="flex items-center gap-2">
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline">SEO</span>
        </TabsTrigger>
        <TabsTrigger value="location" className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          <span className="hidden sm:inline">Локация</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="main" className="space-y-4 mt-6">
        <MainInfoTab context={context} />
      </TabsContent>

      <TabsContent value="description" className="space-y-4 mt-6">
        <DescriptionTab context={context} />
      </TabsContent>

      <TabsContent value="price" className="space-y-4 mt-6">
        <PriceTab context={context} />
      </TabsContent>

      <TabsContent value="seo" className="space-y-4 mt-6">
        <SeoTab context={context} />
      </TabsContent>

      <TabsContent value="location" className="space-y-4 mt-6">
        <LocationTab context={context} />
      </TabsContent>
    </Tabs>
  )
}