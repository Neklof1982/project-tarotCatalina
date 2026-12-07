'use client';

import { useState } from "react";
import Image from "next/image";

interface TarotCard {
  name: string;
  image: string;
}

const tarotCards: TarotCard[] = [
  { name: "La Muerte", image: "/images/card1.jpg" },
  { name: "El Diablo", image: "/images/card2.jpg" },
  { name: "La estrella", image: "/images/card3.jpg" },
  { name: "La Rueda de la Fortuna", image: "/images/card4.jpg" },
  { name: "Los Amantes", image: "/images/card5.jpg" },
  { name: "El Mago", image: "/images/card6.jpg" },
];

const DrawCards = () => {
  const [cardsDrawn, setCardsDrawn] = useState<TarotCard[]>([]);

  const drawCards = () => {
    const shuffledCards = [...tarotCards].sort(() => Math.random() - 0.5);
    setCardsDrawn(shuffledCards.slice(0, 3));
  };

  return (
    <section aria-labelledby="draw-cards-title" className="mx-auto w-full max-w-4xl min-w-0 text-center">
      <h2 id="draw-cards-title" className="mb-3 text-3xl font-semibold sm:text-4xl">
        Déjate guiar por las cartas con Cata
      </h2>
      <p className="mb-6 text-base text-foreground/75 sm:text-lg">
        Haz clic en el botón para recibir tu lectura de tarot.
      </p>

      <div className="flex justify-center">
        <button
          onClick={drawCards}
          className="tarot-button px-6 py-3 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-8 sm:text-lg"
        >
          ¡Tira las cartas!
        </button>
      </div>

      <div aria-live="polite">
        {cardsDrawn.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-5 text-2xl font-semibold sm:text-3xl">Tu lectura de tarot</h3>
            <div className="mx-auto grid max-w-xl grid-cols-3 gap-2 sm:gap-6">
              {cardsDrawn.map((card) => (
                <div key={card.name} className="min-w-0">
                  <Image
                    src={card.image}
                    alt=""
                    width={970}
                    height={1658}
                    sizes="(max-width: 639px) 30vw, 176px"
                    className="aspect-[7/12] h-auto w-full rounded-lg object-cover"
                  />
                  <p className="mt-2 text-xs font-medium break-words sm:text-base">{card.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DrawCards;
