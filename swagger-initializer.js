window.onload = function() {
  window.ui = SwaggerUIBundle({
    // Using 'urls' instead of 'url' triggers the dropdown menu
    urls: [
      { url: "auth.yaml", name: "Auth" },
      { url: "", name: "Storage" },
      { url: "", name: "Reports" }
    ],
    "urls.primaryName": "Main API", // Sets the default selection
    dom_id: '#swagger-ui',
    deepLinking: true,
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIStandalonePreset // Required for the top bar and dropdown
    ],
    plugins: [
      SwaggerUIBundle.plugins.DownloadUrl
    ],
    layout: "StandaloneLayout" // Required to show the dropdown top bar
  });
};
