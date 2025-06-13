export const config = {
  development: {
    //     apiUrl: "http://localhost:8800/api",
    // apiUrl: "https://aksumbase-real-estate.onrender.com/api",
    apiUrl: "https://aksumbase-server.vercel.app/api/",
  },
  production: {
    apiUrl: "https://aksumbase-server.vercel.app/api/",
    // apiUrl: "https://aksumbase-real-estate.onrender.com/api",
  },
};

const mode = import.meta.env.MODE || "development";
export const apiUrl = config[mode].apiUrl;
