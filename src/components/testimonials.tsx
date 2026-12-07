import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { dataTestimonials } from "../../data";
import Image from "next/image";


const Testimonials = () => {
    return (
        <section id="testimonios" aria-labelledby="testimonials-title" className="mx-auto w-full max-w-6xl min-w-0">
            <h2 id="testimonials-title" className="mb-3 text-center text-3xl font-semibold sm:text-4xl">Testimonios</h2>
            <p className="mb-7 text-center text-lg text-foreground/75 sm:mb-10">Opiniones de clientes</p>

            <Carousel
                opts={{
                    align: "start",
                }}
                aria-label="Opiniones de clientes"
                className="w-full min-w-0">
                <CarouselContent>
                    {dataTestimonials.map((testimonial) => (
                        <CarouselItem key={testimonial.id}
                            className="sm:basis-1/2 xl:basis-1/3">
                            <div className="flex h-full flex-col items-center rounded-2xl border border-border bg-card p-5 text-center sm:p-6">
                                <Image
                                    src={testimonial.imageUrl}
                                    alt=""
                                    width={80}
                                    height={80}
                                    className="size-20 rounded-full object-cover"
                                />
                                <p className="mt-4 mb-2 text-xl font-semibold">{testimonial.name}</p>
                                <p className="leading-relaxed text-foreground/80">{testimonial.description}</p>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                <div className="mt-4 flex justify-center gap-3">
                    <CarouselPrevious className="static size-10 translate-y-0" />
                    <CarouselNext className="static size-10 translate-y-0" />
                </div>

            </Carousel>
        </section>
    );
}

export default Testimonials;
