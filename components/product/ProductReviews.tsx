import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatDateEs } from "@/lib/format";
import { getAverageRating, type Product } from "@/lib/products";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-3.5 w-3.5 ${i < rating ? "fill-copper text-copper" : "text-ink/15"}`} />
      ))}
    </div>
  );
}

export function ProductReviews({ product }: { product: Product }) {
  const average = getAverageRating(product);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-display-sm font-bold text-ink">Reseñas</h2>
        {product.reviews.length > 0 && (
          <div className="flex items-center gap-2">
            <Stars rating={Math.round(average)} />
            <span className="font-mono text-sm text-ink">
              {average.toFixed(1)} · {product.reviews.length} {product.reviews.length === 1 ? "reseña" : "reseñas"}
            </span>
          </div>
        )}
      </div>

      {product.reviews.length === 0 ? (
        <p className="rounded border border-dashed border-ink/20 px-4 py-8 text-center text-sm text-smoke">
          Este producto todavía no tiene reseñas. Sé la primera persona en contarnos qué te pareció.
        </p>
      ) : (
        <ul className="flex flex-col divide-y divide-ink/10">
          {product.reviews.map((review) => (
            <li key={review.id} className="flex gap-3 py-5 first:pt-0">
              <Avatar className="h-9 w-9 shrink-0 bg-olive/10">
                <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-1 flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Stars rating={review.rating} />
                    {review.verified && (
                      <span className="font-mono text-[11px] uppercase tracking-wide text-olive">Compra verificada</span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-smoke">{formatDateEs(review.date)}</span>
                </div>
                <p className="text-sm font-medium text-ink">{review.title}</p>
                <p className="text-sm text-smoke">{review.body}</p>
                <p className="text-xs text-smoke">
                  {review.author} · {review.comuna}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
