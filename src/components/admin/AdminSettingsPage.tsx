"use client";

import { useState } from "react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import { adminAccounts, featureFlags } from "@/components/admin/admin-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminSettingsPage() {
  const { t } = useLanguage();
  const [flags, setFlags] = useState(featureFlags);
  const [broadcast, setBroadcast] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");

  const sendBroadcast = () => {
    if (!broadcast.trim()) return;
    toast.success(t("admin.broadcastSent"));
    setBroadcast("");
  };

  const inviteAdmin = () => {
    if (!inviteEmail.trim()) return;
    toast.success(t("admin.inviteSent"));
    setInviteEmail("");
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navSettings")}
        description={t("admin.settingsDesc")}
      />

      <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
        <h2 className="mb-3 text-sm font-semibold">{t("admin.adminAccounts")}</h2>
        <Table>
          <TableHeader>
            <TableRow className="border-krishi-mist dark:border-krishi-dark-border hover:bg-transparent">
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("admin.colName")}</TableHead>
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("settings.email")}</TableHead>
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("admin.colRole")}</TableHead>
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("admin.colStatus")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {adminAccounts.map((acc) => (
              <TableRow key={acc.id} className="border-krishi-mist dark:border-krishi-dark-border">
                <TableCell>{acc.name}</TableCell>
                <TableCell className="text-sm">{acc.email}</TableCell>
                <TableCell>
                  <Badge variant="outline">{acc.role}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={acc.active ? "success" : "secondary"}>
                    {acc.active ? t("admin.active") : t("admin.inactive")}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="mt-4 flex gap-2">
          <Input
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder={t("admin.inviteEmail")}
            className="border-krishi-mist dark:border-krishi-dark-border bg-krishi-rice dark:bg-krishi-dark-bg"
          />
          <Button onClick={inviteAdmin}>{t("admin.inviteAdmin")}</Button>
        </div>
      </div>

      <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
        <h2 className="mb-3 text-sm font-semibold">{t("admin.featureFlags")}</h2>
        <ul className="space-y-3">
          {flags.map((flag) => (
            <li
              key={flag.id}
              className="flex items-center justify-between rounded-lg border border-krishi-mist dark:border-krishi-dark-border px-4 py-3"
            >
              <Label htmlFor={flag.id} className="cursor-pointer">
                {t(flag.labelKey)}
              </Label>
              <Switch
                id={flag.id}
                checked={flag.enabled}
                onCheckedChange={(checked) =>
                  setFlags((prev) =>
                    prev.map((f) =>
                      f.id === flag.id ? { ...f, enabled: checked } : f
                    )
                  )
                }
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
        <h2 className="mb-3 text-sm font-semibold">{t("admin.broadcast")}</h2>
        <Textarea
          value={broadcast}
          onChange={(e) => setBroadcast(e.target.value)}
          placeholder={t("admin.broadcastPlaceholder")}
          className="border-krishi-mist dark:border-krishi-dark-border bg-krishi-rice dark:bg-krishi-dark-bg"
          rows={4}
        />
        <Button className="mt-3" onClick={sendBroadcast}>
          {t("admin.sendBroadcast")}
        </Button>
      </div>
    </div>
  );
}
