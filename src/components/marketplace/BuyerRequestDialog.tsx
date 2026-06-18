"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import {
  createBuyerRequestSchema,
  type BuyerRequestFormValues,
} from "@/lib/marketplace-schemas";

interface BuyerRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: BuyerRequestFormValues) => void;
  productName: string;
}

export function BuyerRequestDialog({
  open,
  onOpenChange,
  onSubmit,
  productName,
}: BuyerRequestDialogProps) {
  const { t } = useLanguage();
  const schema = createBuyerRequestSchema(t);

  const form = useForm<BuyerRequestFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      buyerName: "",
      quantityWanted: 1,
      message: "",
      contactPhone: "",
      contactEmail: "",
    },
  });

  useEffect(() => {
    if (open) form.reset();
  }, [open, form]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.cancel")}>
        <DialogHeader>
          <DialogTitle>{t("marketplace.sendBuyerRequest")}</DialogTitle>
          <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {productName}
          </p>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit((v) => {
              onSubmit(v);
              onOpenChange(false);
            })}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="buyerName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("marketplace.yourName")}</FormLabel>
                  <FormControl>
                    <Input {...field} className="h-11" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="quantityWanted"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("marketplace.quantityWanted")}</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="1"
                      className="h-11"
                      {...field}
                      onChange={(e) => field.onChange(e.target.valueAsNumber)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("marketplace.message")}</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={3} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="contactPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("marketplace.contactPhone")}</FormLabel>
                  <FormControl>
                    <Input type="tel" {...field} className="h-11" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="contactEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("marketplace.contactEmail")}</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} className="h-11" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={() => onOpenChange(false)}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit" size="lg">
                {t("marketplace.sendRequest")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
