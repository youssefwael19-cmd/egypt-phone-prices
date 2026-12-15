import { formatArabicDate, formatPrice, isStale, type Offer } from "@/lib/data";

export default function PriceList({ offers }: { offers: Offer[] }) {
  return (
    <ul className="price-list">
      {offers.map((offer) => {
        const stale = isStale(offer);
        return (
          <li key={`${offer.shop}-${offer.url}`}>
            <span>
              <span className="shop">{offer.shop}</span>
              {offer.variant ? <span className="muted"> — {offer.variant}</span> : null}
            </span>
            <span>
              <span className="amount">{formatPrice(offer.price)}</span>{" "}
              {stale ? (
                <span className="badge stale">السعر قديم — تحقق من المتجر</span>
              ) : null}
              <span className="muted"> · فُحص {formatArabicDate(offer.checked)}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
