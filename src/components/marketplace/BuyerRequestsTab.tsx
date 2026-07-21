"use client";

import { Check, Mail, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import { REQUEST_STATUS_KEYS } from "@/components/marketplace/marketplace-utils";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function BuyerRequestsTab() {
  const { lang, t } = useLanguage();
  const { myBuyerRequests, updateBuyerRequestStatus } = useMarketplace();

  if (myBuyerRequests.length === 0) {
    return (
      <EmptyTabState
        title={t("marketplace.noBuyerRequests")}
        description={t("marketplace.noBuyerRequestsDesc")}
      />
    );
  }

  return (
    <div className="space-y-3">
      {myBuyerRequests.map((request) => {
        const productName =
          lang === "bn" ? request.productNameBn : request.productNameEn;
        const isPending = request.status === "pending";

        return (
          <article
            key={request.id}
            className={cn(
              "rounded-2xl border border-krishi-mist bg-white p-4 sm:p-5",
              "shadow-[0_1px_0_rgba(28,38,32,0.04)]",
              "dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
              isPending && "border-l-4 border-l-krishi-sun"
            )}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {request.buyerName}
                  </h3>
                  <Badge
                    variant={
                      request.status === "accepted"
                        ? "success"
                        : request.status === "declined"
                          ? "danger"
                          : "warning"
                    }
                  >
                    {t(REQUEST_STATUS_KEYS[request.status])}
                  </Badge>
                </div>
                <p className="text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {productName}
                  {" · "}
                  {formatShortDate(request.createdAt, lang)}
                </p>
              </div>
              <p className="font-mono text-sm font-medium text-krishi-canopy dark:text-krishi-sprout sm:text-right">
                {t("marketplace.quantityWanted")}:{" "}
                {formatNumber(request.quantityWanted, lang)}{" "}
                {lang === "bn" ? request.unitBn : request.unitEn}
              </p>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-krishi-ink/85 dark:text-krishi-dark-text/85">
              {request.message}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <a
                href={`tel:${request.contactPhone}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-krishi-leaf hover:underline dark:text-krishi-sprout"
              >
                <Phone className="h-4 w-4" aria-hidden />
                <span className="font-mono">{request.contactPhone}</span>
              </a>
              {request.contactEmail && (
                <a
                  href={`mailto:${request.contactEmail}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-krishi-ink/70 hover:text-krishi-leaf hover:underline dark:text-krishi-dark-text/70"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  {request.contactEmail}
                </a>
              )}
            </div>

            {isPending && (
              <div className="mt-4 flex flex-wrap gap-2 border-t border-krishi-mist/80 pt-4 dark:border-krishi-dark-border">
                <Button
                  size="sm"
                  className="min-h-[44px]"
                  onClick={async () => {
                    const ok = await updateBuyerRequestStatus(
                      request.id,
                      "accepted"
                    );
                    if (ok) {
                      toast.success(t("marketplace.requestAcceptedToast"), {
                        action: {
                          label: t("orders.goOrders"),
                          onClick: () => {
                            window.location.href = "/delivery-payment";
                          },
                        },
                      });
                    } else toast.error(t("auth.toastError"));
                  }}
                >
                  <Check className="h-4 w-4" aria-hidden />
                  {t("marketplace.accept")}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="min-h-[44px] border-krishi-danger/35 text-krishi-danger hover:bg-krishi-danger/10"
                  onClick={async () => {
                    const ok = await updateBuyerRequestStatus(
                      request.id,
                      "declined"
                    );
                    if (ok) toast.success(t("marketplace.requestDeclinedToast"));
                    else toast.error(t("auth.toastError"));
                  }}
                >
                  <X className="h-4 w-4" aria-hidden />
                  {t("marketplace.decline")}
                </Button>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
