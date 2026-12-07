import Image from "next/image";

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { dataSlider } from "../../data";


const AboutMe = () => {
    return (
        <section id="about-me" aria-labelledby="about-title" className="mx-auto w-full max-w-6xl min-w-0">
            <h2 id="about-title" className="mb-3 text-center text-3xl font-semibold sm:text-4xl">Sobre mí</h2>
            <p className="mb-7 text-center text-lg text-foreground/75 sm:mb-10">Conóceme</p>
            <div className="grid min-w-0 items-center gap-8 md:grid-cols-2 lg:gap-12">
                <Carousel
                    orientation="vertical"
                    opts={{ align: "start" }}
                    aria-label="Imágenes de Tarot con Cata"
                    className="mx-auto flex w-full max-w-xl min-w-0 flex-col items-center gap-3"
                >
                    <CarouselPrevious className="static size-10 translate-x-0" />
                    <CarouselContent
                        viewportClassName="aspect-[3/2] w-full rounded-2xl"
                        className="mt-0 h-full touch-pan-x touch-pinch-zoom"
                    >
                        {dataSlider.map(({ id, url }) => (
                            <CarouselItem key={id} className="min-h-0 pt-0">
                                <Image
                                    src={url}
                                    alt="Cartas y objetos de tarot"
                                    width={1280}
                                    height={853}
                                    sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 767px) 576px, (max-width: 1199px) 44vw, 552px"
                                    draggable={false}
                                    className="h-full w-full object-cover"
                                />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselNext className="static size-10 translate-x-0" />
                </Carousel>
                <div className="mx-auto max-w-prose space-y-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
                    <p>
                        Soy una tarotista que encuentra su inspiración en la conexión profunda con las cartas y los
                        mensajes que el universo tiene para ofrecer. Cuando no estoy leyendo el tarot, disfruto de la
                        serenidad de la meditación y el contacto con la naturaleza, ya que creo que la paz interior es
                        clave para una visión clara y profunda. Además, soy una buscadora constante de sabiduría, y los
                        libros son una fuente continua de conocimiento espiritual y crecimiento personal.
                    </p>
                    <p>
                        A través de las
                        redes sociales, comparto mi amor por el tarot, creando contenido que inspira a otros a explorar
                        su propio camino espiritual y descubrir las respuestas que buscan en su vida.
                        Como amante de los gatos, siento una profunda conexión con sus energías misteriosas y su
                        intuición natural. Los gatos, con su serenidad y su capacidad de moverse entre los mundos, me
                        enseñan a confiar en mis propios instintos, los gatos nos invitan a ver más allá de lo visible.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default AboutMe;
