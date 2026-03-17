import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    background?: "default" | "cream" | "sage" | "white" | "none";
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
    ({ className, background = "default", ...props }, ref) => {
        const backgrounds = {
            default: "bg-background",
            cream: "bg-neutral-cream",
            sage: "bg-neutral-sage/20",
            white: "bg-white",
            none: "",
        };

        return (
            <section
                ref={ref}
                className={cn(
                    "py-16 md:py-24 relative overflow-hidden",
                    backgrounds[background],
                    className
                )}
                {...props}
            />
        );
    }
);
Section.displayName = "Section";

export { Section };
