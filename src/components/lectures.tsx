import Card from "@/components/card";

const Lectures = () => {
  return (
    <section id="lecture" aria-labelledby="lectures-title" className="mx-auto w-full max-w-[86rem]">
      <div className="mb-7 text-center sm:mb-10">
        <h2 className="mb-3 text-3xl font-semibold sm:text-4xl" id="lectures-title">Lecturas</h2>
        <p className="text-lg text-foreground/75">Cada lectura es única</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6 2xl:grid-cols-4">
        <div id="lectura-general" className="min-w-0">
          <Card
            title="Lectura General"
            description="¿No sabes por dónde empezar? Esta tirada te da una visión clara 
            de lo que está pasando en tu vida, cubriendo amor, trabajo y bienestar. 
            ¡Perfecta para obtener una perspectiva completa!"
            active
          />
        </div>
        <div id="lectura-amor" className="min-w-0">
          <Card
            title="Lectura de Amor o Relaciones"
            description="¿Dudas sobre tu relación o el amor en tu vida? 
            Con esta lectura descubrirás qué está pasando en tu mundo emocional, qué está bloqueando tu felicidad 
            y cómo mejorar tus conexiones personales."
            active
          />
        </div>
        <div id="lectura-decision" className="min-w-0">
          <Card
            title="Lectura de Decisiones o Elección"
            description="¿Tienes que tomar una gran decisión? 
            Esta tirada te ayuda a ver las opciones disponibles y qué resultados podrías esperar, 
            para que puedas elegir con confianza el camino correcto."
            active
          />
        </div>
        <div id="lectura-ppf" className="min-w-0">
          <Card
            title="Lectura de Pasado, Presente y Futuro"
            description="Esta lectura te conecta con tu historia personal: 
            lo que has vivido, lo que está pasando ahora y lo que está por venir. 
            Perfecta para comprender cómo tu pasado está influenciando el presente y lo que puedes esperar."
            active
          />
        </div>
      </div>
    </section>
  );
};

export default Lectures;
