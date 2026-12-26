# Arkraj website

Plain HTML, CSS and JavaScript. No build step.

Run it: `python -m http.server 8000` in this folder, then open http://localhost:8000. Opening index.html directly does not work, because browsers block modules on file addresses.

- `index.html`: header, homepage, footer and cart panel
- `pages.js`: every other page (shop, product, cart, checkout, order, tracking, ingredients, story, journal, contact, questions, policies)
- `app.js`: page switching, cart, test orders, motion
- `data.js`: 36 products with prices, sizes and ingredients, and the policy text from arkraj.com
- `sizes.js`: width and height of every picture. Add a line when you add a picture
- `pack3d.js`: the 3D packs. `lib/three.min.js` is the three.js library
- `style.css`: all styles

Orders are test orders kept in the browser's sessionStorage, and are erased when the tab closes. The cart and reviews use localStorage. No payment is taken and nothing is sent to Arkraj.
