'use client'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Save, Loader2 } from 'lucide-react'

interface FormActionsProps {
  isSubmitting: boolean
  onCancel?: () => void
}

export function FormActions({ isSubmitting, onCancel }: FormActionsProps) {
  return (
    <>
      <Separator />
      <div className="flex justify-end gap-4">
        {onCancel && (
          <Button 
            type="button" 
            variant="outline" 
            onClick={onCancel}
            disabled={isSubmitting}
            className="min-w-[100px]"
          >
            Отмена
          </Button>
        )}
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="min-w-[150px]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Сохранение...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Сохранить товар
            </>
          )}
        </Button>
      </div>
    </>
  )
}