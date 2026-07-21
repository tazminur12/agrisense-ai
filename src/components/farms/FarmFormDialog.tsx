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
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/hooks/useLanguage";
import {
  createFarmSchema,
  type FarmFormValues,
} from "@/lib/farm-schemas";
import type { Farm } from "@/components/farms/farms-data";
import { LAND_UNIT_KEYS, SOIL_TYPE_KEYS } from "@/components/farms/farm-utils";
import type { TranslationKey } from "@/lib/translations";

interface FarmFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: FarmFormValues) => void | Promise<void>;
  initialValues?: Farm;
  mode?: "add" | "edit";
  loading?: boolean;
}

const landUnits = ["bigha", "acre", "hectare"] as const;
const soilTypes = ["clay", "loam", "sandy", "silt"] as const;

export function FarmFormDialog({
  open,
  onOpenChange,
  onSubmit,
  initialValues,
  mode = "add",
  loading = false,
}: FarmFormDialogProps) {
  const { t } = useLanguage();
  const schema = createFarmSchema(t);

  const form = useForm<FarmFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      location: "",
      landSize: 1,
      landUnit: "bigha",
      soilType: "loam",
    },
  });

  useEffect(() => {
    if (open && initialValues) {
      form.reset({
        name: initialValues.name,
        location: initialValues.location,
        landSize: initialValues.landSize,
        landUnit: initialValues.landUnit,
        soilType: initialValues.soilType,
      });
    } else if (open && !initialValues) {
      form.reset({
        name: "",
        location: "",
        landSize: 1,
        landUnit: "bigha",
        soilType: "loam",
      });
    }
  }, [open, initialValues, form]);

  const handleSubmit = async (values: FarmFormValues) => {
    await onSubmit(values);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.cancel")} className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === "edit" ? t("farms.editFarm") : t("farms.addNewFarm")}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("farms.farmName")}</FormLabel>
                  <FormControl>
                    <Input {...field} className="h-11" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("farms.location")}</FormLabel>
                  <FormControl>
                    <Input {...field} className="h-11" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="landSize"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("farms.landSize")}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        min="0"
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
                name="landUnit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("farms.landUnit")}</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-11">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {landUnits.map((unit) => (
                          <SelectItem key={unit} value={unit}>
                            {t(LAND_UNIT_KEYS[unit])}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="soilType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("farms.soilType")}</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-11">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {soilTypes.map((soil) => (
                        <SelectItem key={soil} value={soil}>
                          {t(SOIL_TYPE_KEYS[soil])}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
              <Button type="submit" size="lg" disabled={loading}>
                {loading ? t("common.loading") : t("common.save")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
