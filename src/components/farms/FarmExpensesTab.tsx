"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ExpenseFormDialog } from "@/components/farms/ExpenseFormDialog";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { FarmSectionHeader } from "@/components/farms/FarmSectionHeader";
import { useLanguage } from "@/hooks/useLanguage";
import { useFarms } from "@/context/FarmsContext";
import type { Farm } from "@/components/farms/farms-data";
import {
  EXPENSE_CATEGORY_KEYS,
  formatCurrency,
  isCurrentMonth,
  PIE_COLORS,
} from "@/components/farms/farm-utils";
import { formatShortDate } from "@/lib/format-date";
import type { ExpenseFormValues } from "@/lib/farm-schemas";

interface FarmExpensesTabProps {
  farm: Farm;
}

export function FarmExpensesTab({ farm }: FarmExpensesTabProps) {
  const { lang, t } = useLanguage();
  const { updateFarm } = useFarms();
  const [dialogOpen, setDialogOpen] = useState(false);

  const monthTotal = useMemo(
    () =>
      farm.expenses
        .filter((e) => isCurrentMonth(e.date))
        .reduce((sum, e) => sum + e.amount, 0),
    [farm.expenses]
  );

  const seasonTotal = useMemo(
    () => farm.expenses.reduce((sum, e) => sum + e.amount, 0),
    [farm.expenses]
  );

  const pieData = useMemo(() => {
    const totals: Record<string, number> = {};
    farm.expenses.forEach((e) => {
      totals[e.category] = (totals[e.category] ?? 0) + e.amount;
    });
    return Object.entries(totals).map(([category, value]) => ({
      name: t(EXPENSE_CATEGORY_KEYS[category as keyof typeof EXPENSE_CATEGORY_KEYS]),
      value,
    }));
  }, [farm.expenses, t]);

  const handleAdd = (values: ExpenseFormValues) => {
    updateFarm(farm.id, (f) => ({
      ...f,
      expenses: [
        { id: `exp-${Date.now()}`, ...values, note: values.note ?? "" },
        ...f.expenses,
      ],
    }));
  };

  return (
    <div className="space-y-6">
      <FarmSectionHeader
        title={t("farms.tabExpenses")}
        description={t("farms.expensesDesc")}
        action={
          <Button size="lg" onClick={() => setDialogOpen(true)}>
            <Plus className="h-5 w-5" />
            {t("farms.addExpense")}
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2">
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("farms.totalExpenseMonth")}
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
                {formatCurrency(monthTotal, lang)}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("farms.totalExpenseSeason")}
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
                {formatCurrency(seasonTotal, lang)}
              </p>
            </CardContent>
          </Card>
        </div>

      {farm.expenses.length === 0 ? (
        <EmptyTabState title={t("farms.noExpenses")} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="text-base">{t("farms.expenseList")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("farms.colDate")}</TableHead>
                    <TableHead>{t("farms.colCategory")}</TableHead>
                    <TableHead>{t("farms.colAmount")}</TableHead>
                    <TableHead className="hidden sm:table-cell">{t("farms.colNote")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {farm.expenses.map((expense) => (
                    <TableRow key={expense.id}>
                      <TableCell>{formatShortDate(expense.date, lang)}</TableCell>
                      <TableCell>{t(EXPENSE_CATEGORY_KEYS[expense.category])}</TableCell>
                      <TableCell className="font-mono">
                        {formatCurrency(expense.amount, lang)}
                      </TableCell>
                      <TableCell className="hidden max-w-[200px] truncate sm:table-cell">
                        {expense.note || "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {pieData.length > 0 && (
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-base">{t("farms.expenseBreakdown")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={2}
                      >
                        {pieData.map((_, i) => (
                          <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) =>
                          formatCurrency(Number(value ?? 0), lang)
                        }
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <ExpenseFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleAdd}
      />
    </div>
  );
}
