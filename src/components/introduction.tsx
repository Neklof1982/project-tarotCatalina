import Image from "next/image";

const Introduction = () => {
    return (
        <section id="home" className="mx-auto flex w-full max-w-4xl min-w-0 flex-col items-center gap-6 py-5 text-center sm:gap-9 sm:px-6 sm:py-8 lg:gap-7 lg:pt-4">
            <div className="min-w-0">
                <p className="mb-3 text-xl sm:text-3xl">Explora el mundo del</p>
                <h1 className="tarot-title-entrance mb-3 text-5xl font-bold sm:text-6xl lg:text-[clamp(5.5rem,8vw,8rem)] lg:leading-none lg:tracking-[-0.04em]">
                    <span className="text-gradient">Tarot</span>
                </h1>
                <p className="mx-auto max-w-[44ch] text-base leading-relaxed text-slate-500 dark:text-slate-300 sm:text-xl">
                    Descubre el misterio y la sabiduría de las cartas.
                </p>
            </div>
            <Image
                src="/images/ImagenTitulo2.jpg"
                alt="Ilustración de una tarotista con sus cartas"
                width={4952}
                height={4769}
                sizes="(max-width: 639px) min(248px, calc(100vw - 32px)), 408px"
                className="h-auto w-full max-w-[15.5rem] rounded-full sm:max-w-[25.5rem]"
                priority
            />
        </section>
    );
}

export default Introduction;
