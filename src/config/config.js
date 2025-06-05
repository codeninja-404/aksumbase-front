export const config = {
  development: {
    // apiUrl: 'http://localhost:8800/api'
    apiUrl: "https://aksumbase-real-estate.onrender.com/api",
  },
  production: {
    apiUrl: "https://aksumbase-real-estate.onrender.com/api",
  },
};

const mode = import.meta.env.MODE || "development";
export const apiUrl = config[mode].apiUrl;
