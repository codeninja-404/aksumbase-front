export const config = {
  development: {
    apiUrl: "http://144.91.123.60:8800/api/",
  },
  production: {
    apiUrl: "http://144.91.123.60:8800/api/",
  },
};

const mode = import.meta.env.MODE || "development";
export const apiUrl = config[mode].apiUrl;
