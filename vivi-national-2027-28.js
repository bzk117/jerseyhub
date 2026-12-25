/* Import complémentaire Vivi 2027-28 — 25/12/2026. À fusionner uniquement après validation du tarif par Julien. */
(()=>{
  const product = {
  "id": "vivi-2027-28-28503",
  "reference": "28503",
  "supplierReference": "28503",
  "name": "2027-28 Scotland Away Football Jersey S-4XL",
  "group": "Écosse",
  "team": "Écosse",
  "category": "national",
  "season": "2027-28",
  "kitType": "away",
  "version": "fan",
  "sleeve": "standard",
  "sizes": [
    "S",
    "M",
    "L",
    "XL",
    "2XL",
    "3XL",
    "4XL"
  ],
  "sizeAudience": "adult",
  "image": "https://ueeshop.ly200-cdn.com/u_file/UPBD/UPBD139/2611/18/products/2027ScotlandAwaySoccerJersey1yixing-220131a572.jpg?x-oss-process=image/format,webp/quality,q_100",
  "images": [
    "https://ueeshop.ly200-cdn.com/u_file/UPBD/UPBD139/2611/18/products/2027ScotlandAwaySoccerJersey1yixing-220131a572.jpg?x-oss-process=image/format,webp/quality,q_100",
    "https://ueeshop.ly200-cdn.com/u_file/UPBD/UPBD139/2611/18/products/2027ScotlandAwaySoccerJersey2-220131e95b.jpg?x-oss-process=image/format,webp/quality,q_100"
  ],
  "supplier": "Vivi Jersey",
  "supplierVerified": true,
  "supplierUrl": "https://vivishopjersey.com/products/2027-28-scotland-away-football-jersey-s-4xl",
  "sourceUrl": "https://vivishopjersey.com/products/2027-28-scotland-away-football-jersey-s-4xl",
  "vivi202728": true,
  "description": "Modèle 2027-2028 annoncé par le fournisseur ; version officielle de la sélection et stock réel non confirmés."
};
  const key = value => (String(value || "").match(/^https?:\/\/(?:www\.)?(?:vivi-jersey\.com|vivishopjersey\.com)(\/products\/[^?#]+)(?:[?#].*)?$/i)?.[1] || "").toLowerCase().replace(/\/$/, "");
  if (!PRODUCTS.some(p => p.id === product.id || [p.supplierUrl,p.sourceUrl].some(url=>key(url)===key(product.supplierUrl)) || (p.category===product.category && p.group===product.group && String(p.name).trim().toLowerCase()===product.name.toLowerCase()))) PRODUCTS.push(product);
})();
