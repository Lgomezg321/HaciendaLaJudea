import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    hoverEffect?: boolean;
}

export function GlassCard({
    children,
    className,
    hoverEffect = false,
    ...props
}: GlassCardProps) {
    return (
        <div
            className={cn(
                "backdrop-blur-md bg-white/10 border border-white/20 rounded-xl shadow-lg transition-all duration-300",
                hoverEffect && "hover:bg-white/15 hover:scale-[1.02] hover:border-gold/50 cursor-pointer",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
