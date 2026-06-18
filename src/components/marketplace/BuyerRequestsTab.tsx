"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import { REQUEST_STATUS_KEYS } from "@/components/marketplace/marketplace-utils";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { cn } from "@/lib/utils";

export function BuyerRequestsTab() {
  const { lang, t } = useLanguage();
  const { myBuyerRequests, updateBuyerRequestStatus } = useMarketplace();

  if (myBuyerRequests.length === 0) {
    return <EmptyTabState title={t("marketplace.noBuyerRequests")} />;
  }

  return (
    <div className="space-y-4">
      {myBuyerRequests.map((request) => {
        const productName =
          lang === "bn" ? request.productNameBn : request.productNameEn;
        const isPending = request.status === "pending";

        return (
          <Card key={request.id}>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <div>
                <CardTitle className="text-base">{request.buyerName}</CardTitle>
                <p className="mt-0.5 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                  {productName} · {formatShortDate(request.createdAt, lang)}
                </p>
              </div>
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
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm">
                <span className="text-krishi-ink/60 dark:text-krishi-dark-text/60">
                  {t("marketplace.quantityWanted")}:{" "}
                </span>
                {formatNumber(request.quantityWanted, lang)}{" "}
                {lang === "bn" ? request.unitBn : request.unitEn}
              </p>
              <p className="text-sm leading-relaxed">{request.message}</p>
              <p className="font-mono text-sm">
                <a
                  href={`tel:${request.contactPhone}`}
                  className="text-krishi-leaf hover:underline"
                >
                  {request.contactPhone}
                </a>
                {request.contactEmail && (
                  <span className="text-krishi-ink/60">
                    {" · "}
                    {request.contactEmail}
                  </span>
                )}
              </p>
              {isPending && (
                <div className="flex gap-2 pt-1">
                  <Button
                    size="sm"
                    onClick={() =>
                      updateBuyerRequestStatus(request.id, "accepted")
                    }
                  >
                    {t("marketplace.accept")}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className={cn("border-krishi-danger/40 text-krishi-danger")}
                    onClick={() =>
                      updateBuyerRequestStatus(request.id, "declined")
                    }
                  >
                    {t("marketplace.decline")}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
