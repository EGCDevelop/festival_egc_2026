import { useEffect, useState } from "react";
import './styles/forging-sequence.css';
import Helpers from "../utils/Helpers";

type Props = {
    bandName: string;
    festivalDate: string;
    festivalStartTime: string;
    onComplete: () => void;
    isRejection?: boolean;
};

const STAGES = [
    "Encendiendo la fragua",
    "Fundiendo el legado",
    "Moldeando la historia",
    "Sellando la invitación",
];

export const ForgingSequence = ({ bandName, festivalDate, festivalStartTime, isRejection = false, onComplete }: Props) => {
    const [stage, setStage] = useState<number>(0);
    const [done, setDone] = useState<boolean>(isRejection);

    // Estados para simular el comportamiento de AnimatePresence (Framer Motion)
    const [isExiting, setIsExiting] = useState(false);
    const [isEntering, setIsEntering] = useState(true);

    useEffect(() => {
        if (done) return;

        if (stage < STAGES.length) {
            const t = setTimeout(() => setStage((s) => s + 1), 1400);
            return () => clearTimeout(t);
        }

        // Iniciar transición de salida de la fragua
        setIsExiting(true);

        // Esperar a que termine la animación de salida (600ms) para cambiar a 'done'
        const tOut = setTimeout(() => {
            setDone(true);
            setIsExiting(false);
            setIsEntering(true); // Activa la entrada del contenido final
        }, 600);

        return () => clearTimeout(tOut);
    }, [stage, done]);

    useEffect(() => {
        if (isEntering) {
            const t = setTimeout(() => setIsEntering(false), 1000);
            return () => clearTimeout(t);
        }
    }, [isEntering, done]);

    const progress = Math.min((stage / STAGES.length) * 100, 100);

    return (
        <section className="fs-section-container">
            {!done ? (
                <div className={`fs-wrapper ${isExiting ? "fs-exit-active" : ""}`}>
                    <div className="fs-forge-core">
                        <div className="fs-outer-glow" />
                        <div className="fs-inner-heat" />
                        <svg className="fs-ring-slow" viewBox="0 0 200 200" fill="none" aria-hidden>
                            <circle cx="100" cy="100" r="96" strokeWidth="0.5" strokeDasharray="2 8" />
                        </svg>
                        <svg className="fs-ring-counter" viewBox="0 0 200 200" fill="none" aria-hidden>
                            <circle cx="100" cy="100" r="96" strokeWidth="0.4" strokeDasharray="1 14" />
                        </svg>
                        <div className="fs-anvil-center">
                            <div className="fs-anvil-mark" />
                        </div>
                        {Array.from({ length: 8 }).map((_, i) => (
                            <span key={i} className="fs-spark" style={{ "--spark-index": i, animationDelay: `${i * 0.2}s` } as React.CSSProperties} />
                        ))}
                    </div>

                    <p className="fs-band-name-sub">{bandName}</p>
                    <h2 className="fs-title-shimmer">Forjando tu invitación</h2>

                    <ul className="fs-stage-list">
                        {STAGES.map((s, i) => (
                            <li key={s} className={`fs-stage-item ${i <= stage ? "fs-item-active" : ""}`}>
                                <span className="fs-stage-bullet" style={{ backgroundColor: i < stage ? "oklch(0.85 0.18 70)" : i === stage ? "oklch(0.965 0.008 85)" : "oklch(0.28 0 0)", animation: i === stage ? "fs-bullet-pulse 1.2s infinite ease-in-out" : "none" }} />
                                <span>{s}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="fs-progress-bar-bg">
                        <div className="fs-progress-bar-fill" style={{ width: `${progress}%` }} />
                    </div>
                </div>
            ) : (
                <div className={`fs-wrapper-done ${isEntering ? "fs-enter-done-active" : ""}`}>
                    <div className="fs-success-icon-container">
                        <div className="fs-success-glow" />
                        <svg viewBox="0 0 100 100" className="fs-success-svg">
                            <circle cx="50" cy="50" r="46" fill="none" strokeWidth="0.6" />
                            <path
                                d="M30 52 L45 66 L72 36"
                                fill="none"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="fs-checkmark-path"
                            />
                        </svg>
                    </div>

                    <p className="fs-band-name-sub fs-delay-1">{bandName}</p>

                    <h2 className="fs-title-final fs-delay-2">
                        <span className="fs-shimmer-effect">
                            {isRejection ? "Hemos recibido tu respuesta" : "Invitación forjada"}
                        </span>
                    </h2>

                    <div className="fs-divider fs-delay-3" />
                    {isRejection ? (
                        <p className="fs-description-final fs-delay-4" style={{ textAlign: 'center', fontSize: '1.2rem' }}>
                            Lamentamos no contar con ustedes.
                        </p>
                    ) : (
                        <>
                            <p className="fs-description-final fs-delay-4">
                                Hagamos historia juntos este{" "}
                                <span className="fs-highlight">{Helpers.formatForgingDate(festivalDate)}</span> a las{" "}
                                <span className="fs-highlight">{Helpers.formatForgingTime(festivalStartTime)} hrs</span>.
                            </p>

                            <div className="fs-date-grid fs-delay-5">
                                <div className="fs-date-item">
                                    <p className="fs-date-value">{new Date(festivalDate).getDate()}</p>
                                    <p className="fs-date-label">{new Date(festivalDate).toLocaleDateString('es-ES', { month: 'long' })}</p>
                                </div>
                                <span className="fs-grid-line" />
                                <div className="fs-date-item">
                                    <p className="fs-date-value">{new Date(festivalDate).getFullYear()}</p>
                                    <p className="fs-date-label">Año</p>
                                </div>
                                <span className="fs-grid-line" />
                                <div className="fs-date-item">
                                    <p className="fs-date-value">{Helpers.formatForgingTime(festivalStartTime)}</p>
                                    <p className="fs-date-label">Hora</p>
                                </div>
                            </div>
                        </>
                    )}

                    <button onClick={onComplete} className="fs-btn-continue fs-delay-6">
                        <span className="fs-btn-bg" />
                        <span className="fs-btn-text">
                            Continuar <span>→</span>
                        </span>
                    </button>
                </div>
            )}
        </section>
    )
}
