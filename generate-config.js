const fs = require("fs");

const redirectUrl = process.env.REDIRECT_URL;

if (!redirectUrl) {
    throw new Error("REDIRECT_URL environment variable is missing!");
}

const config = {
    REDIRECT_URL: redirectUrl
};

fs.writeFileSync(
    "config.js",
    `window.APP_CONFIG = ${JSON.stringify(config)};`
);

console.log("Configuration generated successfully!");