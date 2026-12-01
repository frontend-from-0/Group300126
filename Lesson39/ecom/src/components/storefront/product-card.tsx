import Image from 'next/image';

import { CheckoutButton } from '@/components/storefront/checkout-button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Category, Currency } from '@/prisma/enums';
import { formatPrice } from '@/types/currency';
import { formatCategoryLabel } from '@/types/product';

type ProductCardProps = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  currency: Currency;
  category: Category;
  imageUrl?: string;
  priceId?: string | null;
  quantity?: string;
};

export function ProductCard({
  name,
  description,
  priceCents,
  currency,
  category,
  imageUrl,
  priceId,
  quantity = '1',
}: ProductCardProps) {
  const priceLabel = formatPrice(priceCents, currency);

  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-4/3 bg-muted">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            No image
          </div>
        )}
      </div>
      <CardHeader className="gap-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-1 text-base">{name}</CardTitle>
          <Badge variant="secondary">{formatCategoryLabel(category)}</Badge>
        </div>
        <CardDescription className="line-clamp-2">{description}</CardDescription>
      </CardHeader>
      <CardFooter className="flex justify-between border-t border-border pt-4">
        <p className="text-lg font-semibold text-foreground">{priceLabel}</p>
        {priceId ? (
          <CheckoutButton priceId={priceId} quantity={quantity} />
        ) : null}
      </CardFooter>
    </Card>
  );
}
