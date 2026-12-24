V SCALE WEBSITE - README
=========================
HOW TO OPEN
1. Download V-SCALE-finalWEBSITE.zip and right-click > Extract All (Windows) or double-click (Mac).
2. Open the extracted folder and double-click index.html. No server, domain or paid service needed.

REPLACE THE FOUNDER PHOTO
Overwrite assets/images/founder.jpg (full photo shows uncropped, any portrait/landscape ratio works) with your photo (keep the same name; portrait, around 900x1000px or larger).

ADD PORTFOLIO VIDEOS AND POSTERS
1. Put the MP4 in assets/videos/ai-videos/, product-ads/ or brand-reels/ (keep under ~15 MB; H.264 MP4 works everywhere).
2. Save a preview image (JPG) in assets/images/portfolio/ (e.g. grab a frame) - 360x640 for vertical videos.
3. In index.html, find the Our Work section (id="work"), copy one <button class="tile"...> line, and change:
   data-cat   = ai | poster | product | reel | campaign (separate several with spaces)
   data-type  = video or image
   data-src   = path to the MP4 (or poster image)
   the <img src> and alt text, and the title/label inside <span class="cap">.
4. Posters: to add posters, create assets/posters/ and add a tile with data-type="image" and a matching filter button.
Note: the videos currently shown are labelled "Sample". Remove or relabel them if they are not your own work.

UPDATE CONTACT DETAILS
Search index.html for 917904109242, 7904109242, vaanisree@gmail.com and vscale_digital and change them. Also change WA='917904109242' near the bottom of js/script.js (this is the number the enquiry form sends to).

CONTACT FORM
There is no backend. "Send Enquiry" validates the form and opens WhatsApp with the message pre-filled; the visitor must press send in WhatsApp.

PUBLISH LATER
1. Upload the whole folder (keeping its structure) to any static host: Netlify, GitHub Pages, Cloudflare Pages, Vercel or your domain's cPanel public_html.
2. Buy a domain (GoDaddy, Namecheap, Google Domains alternatives) and in the host's "Domains" settings add it; then set the DNS records the host shows you (usually an A record and a CNAME for www).
3. Wait for DNS and HTTPS to activate (minutes to a few hours).
4. Optionally update the og:image/og:url tags in index.html to your full domain URL.

HERO VIDEO
The video on the right of the home page is assets/videos/hero/vscale-logo.mp4 (poster: assets/images/hero/hero-video-poster.jpg). Replace both to change it.

FOLDERS
css/ (style.css, responsive.css)   js/script.js   assets/images (logo, founder, hero, portfolio previews)
assets/videos (ai-videos, product-ads, brand-reels)   assets/posters   assets/icons
