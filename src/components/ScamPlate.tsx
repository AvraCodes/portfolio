// coco has no screenshot, so its plate is one of its own demo messages with the tells marked.
export function ScamPlate({ className = "", uid }: { className?: string; uid: string }) {
  return (
    <svg className={`diagram ${className}`} viewBox="0 0 960 600" role="img" aria-labelledby={`${uid}-title ${uid}-desc`}>
      <title id={`${uid}-title`}>A scam text from coco’s demo inbox</title>
      <desc id={`${uid}-desc`}>
        The message reads: Your parcel is held at our hub because the address is incomplete. Pay Rs 25 redelivery fee
        within 12 hours. Two parts are underlined in red: it asks for money, and it sets a deadline.
      </desc>
      <text x="40" y="96">Your parcel is held at our hub</text>
      <text x="40" y="172">because the address is incomplete.</text>
      <text x="40" y="288">Pay Rs 25 redelivery fee</text>
      <path className="diagram__mark" d="M40 306 H 612" />
      <text x="40" y="340" className="diagram__note diagram__tell">Asks for money</text>
      <text x="40" y="436">within 12 hours.</text>
      <path className="diagram__mark" d="M40 454 H 408" />
      <text x="40" y="488" className="diagram__note diagram__tell">Sets a deadline</text>
      <text x="40" y="568" className="diagram__note">One of seven made-up messages in coco’s demo inbox</text>
    </svg>
  );
}
