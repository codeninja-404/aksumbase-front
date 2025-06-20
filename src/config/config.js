export const config = {
  development: {
    apiUrl: "http://localhost:8800/api/",
    // apiUrl: "https://aksumbase-server.vercel.app/api/",
  },
  production: {
    // apiUrl: "https://aksumbase-server.vercel.app/api/",
    apiUrl: "http://localhost:8800/api/",
  },
};

const mode = import.meta.env.MODE || "development";
export const apiUrl = config[mode].apiUrl;
