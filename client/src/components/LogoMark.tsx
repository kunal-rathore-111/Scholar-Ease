interface LogoMarkProps {
    /** box size in px (default 24 = h-6 w-6) */
    size?: number;
    className?: string;
}

export default function LogoMark({ size = 24, className = "" }: LogoMarkProps) {
    return (
        <span
            className={`inline-grid place-items-center rounded-md border border-white/[0.14] bg-[#0c0c0e] text-[#ededee] ${className}`}
            style={{ height: size, width: size }}
        >
            <svg
                width={size * 0.64}
                height={size * 0.64}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M2.5 9.2L12 5l9.5 4.2L12 13.4 2.5 9.2Z" />
                <path d="M6.3 11.1V15.2c0 1.5 2.55 2.9 5.7 2.9s5.7-1.4 5.7-2.9V11.1" />
                <path d="M21.5 9.4V14.4" />
            </svg>
        </span>
    );
}