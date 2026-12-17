import Image from "next/image";

export function HeroPhones() {
  return (
    <div className="product-screens">
      <figure>
        <Image
          src="/screens/chillpup-home.jpg"
          alt="ChillPup home screen with recent signs and a recommended routine"
          width={591}
          height={1280}
          priority
          sizes="(max-width: 700px) 35vw, 190px"
        />
        <figcaption>Choose a routine</figcaption>
      </figure>
      <figure>
        <Image
          src="/screens/chillpup-session.jpg"
          alt="ChillPup session showing one step of a guided routine"
          width={564}
          height={1280}
          sizes="(max-width: 700px) 35vw, 190px"
        />
        <figcaption>Follow a step</figcaption>
      </figure>
    </div>
  );
}
