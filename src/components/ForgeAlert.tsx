import { useEffect, type JSX } from "react";
import './styles/forge-alert.css';

export type AlertType = 1 | 2 | 3 | 4;

interface ForgeAlertProps {
    type: AlertType;
    message: string;
    onClose: () => void;
    autoCloseTime?: number;
}

export const ForgeAlert = ({
    type,
    message,
    onClose,
    autoCloseTime = 5000,
}: ForgeAlertProps): JSX.Element => {

    // Auto-cerrar la alerta después de cierto tiempo para mejorar la UX
    useEffect(() => {
        if (autoCloseTime > 0) {
            const timer = setTimeout(() => {
                onClose();
            }, autoCloseTime);
            return () => clearTimeout(timer);
        }
    }, [type, message, onClose, autoCloseTime]);

    // Configuración dinámica basada en el número de tipo recibido
    const alertConfig = {
        1: { class: "alert-success", label: "ACEPTADA", icon: "✓" },
        2: { class: "alert-error", label: "RECHAZADA", icon: "✕" },
        3: { class: "alert-pending", label: "PENDIENTE", icon: "⧗" },
        4: { class: "alert-warning", label: "ADVERTENCIA", icon: "⚠" },
    }[type];

    return (
        <div className="forge-alert-overlay">
            <div className={`forge-alert-card ${alertConfig.class}`}>

                {/* Barra de progreso de tiempo restante (Efecto visual premium) */}
                {autoCloseTime > 0 && (
                    <div
                        className="alert-progress-bar"
                        style={{ animationDuration: `${autoCloseTime}ms` }}
                    />
                )}

                {/* Contenedor del Icono Neón */}
                <div className="alert-icon-wrapper">
                    <span>{alertConfig.icon}</span>
                </div>

                {/* Contenido de Texto */}
                <div className="alert-content">
                    <strong className="alert-title">{alertConfig.label}</strong>
                    <p className="alert-message">{message}</p>
                </div>

                {/* Botón de Cierre Manual */}
                <button className="alert-close-btn" onClick={onClose} aria-label="Cerrar alerta">
                    ✕
                </button>
            </div>
        </div>
    );
};