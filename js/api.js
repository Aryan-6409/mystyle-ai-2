// MyStyle AI - Backend Connection

window.MYSTYLE_API = {
    BASE_URL: "https://mystyle-ai-2.onrender.com",

    async checkConnection() {
        try {
            const response = await fetch(
                `${this.BASE_URL}/health`
            );

            if (!response.ok) {
                throw new Error("Backend connection failed");
            }

            return await response.json();

        } catch (error) {
            console.error("MyStyle AI:", error);
            return {
                status: "offline",
                message: "Unable to connect to backend"
            };
        }
    }
};
