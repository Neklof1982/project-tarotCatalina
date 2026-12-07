import { itemsNavbar } from "../../data";
import { ModeToggle } from "./toggle-theme";

const NavBar = () => {
    return (
        <nav
            aria-label="Navegación principal"
            className="fixed inset-x-0 bottom-0 z-30 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-4 md:sticky md:top-4 md:bottom-auto md:px-0 md:pb-0"
        >
            <div className="mx-auto flex w-full max-w-lg items-center gap-1 rounded-full border border-border bg-background/95 p-1 shadow-lg backdrop-blur md:w-fit md:max-w-full md:gap-2 md:px-3">
                {itemsNavbar.map((item) => (
                    <a
                        key={item.id}
                        href={item.link}
                        aria-label={item.title}
                        className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-2 text-[#4b1248] transition-colors hover:bg-[#4b1248]/10 focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-amber-100 dark:hover:bg-white/10 md:flex-none md:px-3"
                    >
                        <span aria-hidden="true">{item.icon}</span>
                        <span className="hidden text-sm font-medium whitespace-nowrap lg:inline">{item.title}</span>
                    </a>
                ))}
                <ModeToggle />

            </div>

        </nav>

    );
}

export default NavBar;
