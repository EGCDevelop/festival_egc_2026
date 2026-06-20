class Helpers {
    /**
 * Convierte un string de fecha ISO en un formato legible en español.
 * @param dateStr Ejemplo: "2026-08-28T00:00:00"
 * @returns Ejemplo: "28 de agosto de 2026"
 */
    static formatForgingDate = (dateStr: string): string => {
        if (!dateStr) return "";

        // 1. Extraemos solo la parte de la fecha (YYYY-MM-DD) para evitar problemas de zona horaria
        const [datePart] = dateStr.split("T");
        const [year, month, day] = datePart.split("-");

        // 2. Creamos la fecha usando enteros locales (el mes en JS es base 0, por eso restamos 1)
        const localDate = new Date(Number(year), Number(month) - 1, Number(day));

        // 3. Formateamos utilizando el formateador nativo de JavaScript
        return localDate.toLocaleDateString("es-ES", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    /**
 * Convierte un formato de hora HH:MM:SS a HH:MM
 * @param timeStr Ejemplo: "10:00:00"
 * @returns Ejemplo: "10:00"
 */
    static formatForgingTime = (timeStr: string): string => {
        if (!timeStr) return "";

        // Dividimos por los dos puntos
        const parts = timeStr.split(":");

        // Si el formato es correcto, devolvemos solo hora y minuto
        if (parts.length >= 2) {
            return `${parts[0]}:${parts[1]}`;
        }

        return timeStr; // Retorno preventivo
    };
}

export default Helpers;