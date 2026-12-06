import "dotenv/config";

export const params = {
  client_id: process.env.FORTYTWO_UID,
  client_secret: process.env.FORTYTWO_SECRET,
  grant_type: "client_credentials",
};

export const options = {
  headers: { "content-type": "application/x-www-form-urlencoded" },
};

export const port = Number(process.env.PORT) || 3000;
