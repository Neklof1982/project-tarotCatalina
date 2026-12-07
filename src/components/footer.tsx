import { FaInstagram, FaFacebookF, FaTiktok, FaPinterestP } from 'react-icons/fa';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer
      className="border-t border-transparent bg-[#4b1248] px-4 pt-8 pb-[calc(5rem+env(safe-area-inset-bottom))] text-white md:pb-8
        dark:border-[#4a2a47] dark:bg-[#211422] dark:text-[#f8f1ee]
        [&_a]:text-[#f0c27b] [&_a]:underline-offset-4 [&_a]:transition-[color]
        [&_a:hover]:text-[#ffe4b9] [&_a:hover]:underline
        [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#f0c27b]"
    >
      {/* Grid de tres columnas */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 justify-items-center gap-x-8 gap-y-8 text-center md:grid-cols-3">
        {/* Columna de contacto */}
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">Contacto</h3>
          <Link href="/#contact" className="font-bold" aria-label="Enviar un correo">Mandame un correo</Link>
          <p className='pt-1'>Horario:</p>
          <p>Lunes - Viernes</p>
          <p>18:00h - 20:00h</p>
        </div>

        {/* Columna sobre mí */}
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">Sobre mí</h3>
          <Link href="/#about-me" className='block'>Sobre mí</Link>
          <Link href="/privacy">Política de Privacidad</Link>
          <div className="flex justify-center space-x-4 mt-4">
            <a href="https://instagram.com" target="_blank" aria-label="Instagram">
              <FaInstagram className="text-2xl" />
            </a>
            <a href="https://tiktok.com" target="_blank" aria-label="TikTok">
              <FaTiktok className="text-2xl" />
            </a>
            <a href="https://facebook.com" target="_blank" aria-label="Facebook">
              <FaFacebookF className="text-2xl" />
            </a>
            <a href="https://pinterest.com" target="_blank" aria-label="Pinterest">
              <FaPinterestP className="text-2xl" />
            </a>
          </div>
        </div>

        {/* Columna clases de tarot */}
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">Clases de Tarot</h3>
          <ul className="list-none space-y-1">
            <li><Link href="/#lectura-general">Lectura General</Link></li>
            <li><Link href="/#lectura-amor">Lectura de Amor o Relaciones</Link></li>
            <li><Link href="/#lectura-decision">Lectura de Decisiones o Elección</Link></li>
            <li><Link href="/#lectura-ppf">Lectura de Pasado, Presente y Futuro</Link></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm mt-8">
        <p>&copy; 2027 Tarot con Cata. Todos los derechos reservados.</p>
        <p className="mt-2">
          Diseño y desarrollo por {" "}
          <a
            href="https://github.com/neklof1982"
            target="_blank"
            className="underline"
          >
            J.A.R
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
