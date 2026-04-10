module.exports = {
  apps: [
    {
      name: "dmps",
      script: "./server.js",
      cwd: __dirname,
      env: {
        PORT: 3000,
        NODE_ENV: "production",
        HOSTNAME: "0.0.0.0"
      },
    },
  ],
};
