export const config = {
  development: {
    apiUrl: "https://api.aksumbase.com/api/",
  },
  production: {
    apiUrl: "https://api.aksumbase.com/api/",
  },
};

const mode = import.meta.env.MODE || "development";
export const apiUrl = config[mode].apiUrl;
