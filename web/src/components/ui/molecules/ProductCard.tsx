// src/components/ui/molecules/ProductCard.tsx
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/atoms/Badge";
import { cn } from "@/lib/cn";
import { formatPrice, type Product } from "@/lib/mock/home";

interface ProductCardProps {
    product: Product;
    className?: string;
    priority?: boolean;
}

function ProductBadge({ product }: { product: Product }) {
    if (product.salePrice) return <Badge variant="sale">Sale</Badge>;
    if (product.isNew) return <Badge variant="new">New</Badge>;
    if (product.availability === "Made to order") return <Badge variant="made">Made to order</Badge>;
    return null;
}

/** Shared product card: photo hover swap, name, price, badge. */
export function ProductCard({ product, className, priority = false }: ProductCardProps) {
    const price = product.salePrice ?? product.price;

    return (
        <Link
            href={product.href}
            className={cn(
                "group flex flex-col gap-3 rounded-2xl outline-none transition-transform duration-150 ease-press active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                className
            )}
        >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-card-border bg-surface-sunken">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority={priority}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-craft group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <Image
                    src={product.hoverImage}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="hidden object-cover opacity-0 transition-opacity duration-300 ease-craft group-hover:opacity-100 md:block motion-reduce:hidden"
                />
                <div className="absolute left-3 top-3">
                    <ProductBadge product={product} />
                </div>
            </div>
            <div className="flex flex-col gap-1">
                <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-medium leading-snug text-foreground">
                        {product.name}
                    </h3>
                </div>
                <p className="text-xs text-muted">{product.descriptor}</p>
                <div className="mt-0.5 flex items-baseline gap-2">
                    <span className="text-sm font-semibold text-foreground">{formatPrice(price)}</span>
                    {product.salePrice && (
                        <span className="text-xs text-muted line-through">{formatPrice(product.price)}</span>
                    )}
                </div>
                <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted/80">
                    {product.availability}
                </p>
            </div>
        </Link>
    );
}
