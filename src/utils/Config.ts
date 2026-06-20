class Config {
    static get apiUrl(): string {
        const url = import.meta.env.VITE_API_URL;

        if (!url) {
            throw new Error("VITE_API_URL is not defined in the environment variables.");
        }

        return url;
    }
}

export default Config;