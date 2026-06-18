"use client";

import { Trash2, PackageCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import { formatPrice, STATUS_KEYS } from "@/components/marketplace/marketplace-utils";
import { formatNumber } from "@/lib/format-date";

export function MyListingsTab() {
  const { lang, t } = useLanguage();
  const { myListings, updateListingStatus, deleteListing } = useMarketplace();

  if (myListings.length === 0) {
    return <EmptyTabState title={t("marketplace.noMyListings")} />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{t("marketplace.myListings")}</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("marketplace.colProduct")}</TableHead>
              <TableHead>{t("marketplace.colPrice")}</TableHead>
              <TableHead>{t("marketplace.quantity")}</TableHead>
              <TableHead>{t("marketplace.colStatus")}</TableHead>
              <TableHead className="text-right">{t("marketplace.colActions")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {myListings.map((listing) => {
              const name = lang === "bn" ? listing.nameBn : listing.nameEn;
              return (
                <TableRow key={listing.id}>
                  <TableCell className="font-medium">{name}</TableCell>
                  <TableCell className="font-mono">
                    {formatPrice(
                      listing.pricePerUnit,
                      listing.unitBn,
                      listing.unitEn,
                      lang
                    )}
                  </TableCell>
                  <TableCell className="font-mono">
                    {formatNumber(listing.quantity, lang)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        listing.status === "active"
                          ? "success"
                          : listing.status === "sold"
                            ? "secondary"
                            : "warning"
                      }
                    >
                      {t(STATUS_KEYS[listing.status])}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      {listing.status === "active" && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => updateListingStatus(listing.id, "sold")}
                        >
                          <PackageCheck className="h-4 w-4" />
                          <span className="hidden sm:inline">
                            {t("marketplace.markSold")}
                          </span>
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteListing(listing.id)}
                        aria-label={t("marketplace.deleteListing")}
                      >
                        <Trash2 className="h-4 w-4 text-krishi-danger" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
