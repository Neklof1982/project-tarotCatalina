interface CardProps {
    title: string,
    description: string;
    active?: boolean;
}

const Card = ({ title, description, active }: CardProps) => {
    return (
        <div className="group relative flex h-full min-h-56 w-full items-center overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:bg-[#4b1248]">
            {active && (
                <>
                    <span className="absolute block top-0 left-0 w-full h-1 animate-to-right" />
                    <span className="absolute block -top-full right-0 w-1 h-full animate-to-bottom"
                             style={{animationDelay: "0.5s", }}/>
                    <span className="absolute block bottom-0 -right-full w-full h-1 animate-to-left"
                            style={{animationDelay: "1s", }}/>
                    <span className="absolute block -bottom-full left-0 w-1 h-full animate-to-top"
                            style={{animationDelay: "1.5s", }}/>
                </>
            )}
            <div className="relative w-full min-w-0 p-5 text-center text-card-foreground group-hover:text-white sm:p-7">
                <h3 className="mb-3 text-xl font-bold sm:text-2xl">{title}</h3>
                <p className="text-sm leading-relaxed sm:text-base">{description}</p>
            </div>
        </div>
    );
}

export default Card;
