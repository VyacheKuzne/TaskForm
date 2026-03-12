"use client";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Hash, Percent } from "lucide-react";
import { TabComponentProps } from "./types";
import { ControllerRenderProps } from "react-hook-form";
import { ProductFormValues } from "@/lib/validations/product-schema";

export function PriceTab({ context }: TabComponentProps) {
  const { form } = context;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Hash className="h-5 w-5" />
          Цена и кэшбэк
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField
          control={form.control}
          name="marketplace_price"
          render={({
            field,
          }: {
            field: ControllerRenderProps<
              ProductFormValues,
              "marketplace_price"
            >;
          }) => (
            <FormItem>
              <FormLabel>Цена (₽)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="0"
                  className="h-11 text-lg"
                  value={field.value}
                  onChange={(e) => field.onChange(parseFloat(e.target.value))}
                />
              </FormControl>
              <FormDescription>Укажите цену в рублях</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="cashback_type"
            render={({
              field,
            }: {
              field: ControllerRenderProps<ProductFormValues, "cashback_type">;
            }) => (
              <FormItem>
                <FormLabel>Тип кэшбэка</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Выберите тип кэшбэка" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="percent">Процент</SelectItem>
                    <SelectItem value="const">Фиксированный</SelectItem>
                    <SelectItem value="no_cashback">Без кэшбэка</SelectItem>
                    <SelectItem value="lcard_cashback">
                      На карту лояльности
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="chatting_percent"
            render={({
              field,
            }: {
              field: ControllerRenderProps<
                ProductFormValues,
                "chatting_percent"
              >;
            }) => (
              <FormItem>
                <FormLabel>Процент за чат</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type="number"
                      placeholder="4"
                      className="h-11 pl-8"
                      value={field.value}
                      onChange={(e) =>
                        field.onChange(parseFloat(e.target.value))
                      }
                    />
                    <Percent className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground" />
                  </div>
                </FormControl>
                <FormDescription>
                  Процент от стоимости за консультацию
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </CardContent>
    </Card>
  );
}
