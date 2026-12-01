module.exports = {
  ci: {
    collect: {
      startServerCommand: "npm run start",
      startServerReadyPattern: "react-router-serve",
      url: ["http://localhost:3000/", "http://localhost:3000/portfolio"],
      numberOfRuns: 3,
      settings: {
        onlyCategories: ["performance"],
        formFactor: "mobile",
      },
    },
    upload: {
      target: "filesystem",
      outputDir: "build/lighthouse",
    },
  },
}
