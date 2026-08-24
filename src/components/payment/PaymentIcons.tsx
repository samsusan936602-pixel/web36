import Image from "next/image";

const paymentMethods = [
  { name: "Visa", asset: "visa" },
  { name: "Mastercard", asset: "mastercard" },
  { name: "American Express", asset: "american-express" },
  { name: "PayPal", asset: "paypal" },
  { name: "Apple Pay", asset: "apple-pay" },
  { name: "Google Pay", asset: "google-pay" },
  { name: "Discover", asset: "discover" },
];

export default function PaymentIcons() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-2.5 md:justify-end" aria-label="Accepted payment methods">
      {paymentMethods.map((method) => (
        <li key={method.name} className="payment-badge" aria-label={method.name}>
          <span className="sr-only">{method.name}</span>
          <Image
            src={`/images/payments/${method.asset}.svg`}
            alt=""
            width={42}
            height={20}
            unoptimized
            className="payment-badge-logo"
          />
        </li>
      ))}
    </ul>
  );
}
