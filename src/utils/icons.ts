/**
 * Mapea etiquetas de texto a nombres oficiales de iconos de Lucide.
 * Si no hay mapeo, devuelve la etiqueta en minúsculas.
 */
export const getIconName = (label: string): string => {
    const iconMap: Record<string, string> = {
        email: "mail",
        linkedin: "linkedin",
        github: "github",
        cv: "file-text",
        resume: "file-user",
    };

    const key = label.toLowerCase();
    return iconMap[key] || key;
};