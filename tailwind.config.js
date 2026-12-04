/** Build CSS: npx tailwindcss@3 -i assets/site.src.css -o assets/site.css --minify */
module.exports = {
  content: ["./index.html", "./assets/app.js", "./admin/index.html", "./assets/admin.js"],
  theme: { extend: {} },
  plugins: [],
};
