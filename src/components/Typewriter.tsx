import { useEffect, useState } from "react";

interface TypewriterProps {
    text: string;
    speed?: number; // Velocidad en milisegundos por letra
}

export const Typewriter = ({ text, speed = 80 }: TypewriterProps) => {
    const [displayedText, setDisplayedText] = useState<string>('');

    useEffect(() => {
        setDisplayedText(''); // Reiniciamos el texto al montar o si cambia

        const timer = setInterval(() => {
            setDisplayedText((prev) => {
                if (prev.length >= text.length) {
                    clearInterval(timer);
                    return prev;
                }

                const nextChar = text.charAt(prev.length);
                return prev + nextChar;
            });
        }, speed);

        return () => clearInterval(timer);
    }, [text, speed]);

    return <>{displayedText}</>;
}
