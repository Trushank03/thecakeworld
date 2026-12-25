import hero from "./assets/hero.jpg";
import redvelvet from "./assets/redvelvet.jpg";
import fresh from "./assets/fresh.jpg";
import custom from "./assets/custom.jpg";
import display from "./assets/display.jpg";
import drip from "./assets/drip.jpg";
import indian from "./assets/indian.jpg";
import baker from "./assets/baker.jpg";
import interior from "./assets/interior.jpg";
import pastry from "./assets/pastry.jpg";

/**
 * To use your own shop photos: drop them in src/assets and
 * swap the imports above — every page picks them up from here.
 */
export const img = { hero, redvelvet, fresh, custom, display, drip, indian, baker, interior, pastry };

export const SHOP = {
  name: "The Cake World",
  nameDeva: "द केक वर्ल्ड",
  area: "Nilaje",
  address: "Badalapur Pipeline Rd, Nilaje, Kalyan, Maharashtra 421204",
  landmark: "Casa Bella Gold, Katai Village",
  plusCode: "535G+QC Nilaje",
  phoneDisplay: "090763 25353",
  phoneTel: "+919076325353",
  whatsapp: "919076325353",
  closes: "11 PM",
  priceRange: "₹200 – ₹1,400 per person",
  rating: 4.7,
  reviewCount: 155,
  mapsLink: "https://www.google.com/maps/search/?api=1&query=The+Cake+World+Nilaje+Kalyan+Badalapur+Pipeline+Rd",
  mapsEmbed:
    "https://www.google.com/maps?q=The+Cake+World+Nilaje+Kalyan+Badalapur+Pipeline+Rd&output=embed",
};

export const waLink = (text: string) =>
  `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;

export type Cake = {
  name: string;
  desc: string;
  pastry: number;
  half: number;
  kg: number;
};

export type Category = {
  id: "chocolate" | "indian" | "fresh";
  title: string;
  script: string;
  blurb: string;
  image: string;
  cakes: Cake[];
};

export const MENU: Category[] = [
  {
    id: "chocolate",
    title: "Chocolate Cake",
    script: "Cocoa, deep & dark",
    blurb: "Truffles, ganaches and crunchy toppings layered through soft chocolate sponge.",
    image: drip,
    cakes: [
      { name: "Black Velvet", desc: "Chocolate truffle and pearls between layers of chocolate sponge, frosted with chocolate truffle.", pastry: 60, half: 400, kg: 800 },
      { name: "Rich Truffle", desc: "Chocolate truffle between layers of chocolate sponge, frosted with chocolate truffle.", pastry: 60, half: 400, kg: 800 },
      { name: "Dark Choco Chips", desc: "Chocolate truffle between chocolate sponge, garnished with dark chocolate chips.", pastry: 80, half: 450, kg: 900 },
      { name: "Choco Almond", desc: "Chocolate truffle with roasted almonds between layers of chocolate sponge.", pastry: 80, half: 450, kg: 900 },
      { name: "Choco Walnut", desc: "Chocolate truffle and walnuts folded between layers of chocolate sponge.", pastry: 80, half: 450, kg: 900 },
      { name: "KitKat Cake", desc: "Chocolate mousse cream with crushed KitKat between layers of chocolate sponge.", pastry: 80, half: 450, kg: 900 },
      { name: "Cake World Cassotta", desc: "White chocolate truffle with walnuts and hazelnut pieces between chocolate sponge.", pastry: 80, half: 500, kg: 1000 },
      { name: "White Truffle", desc: "White chocolate truffle between layers of vanilla sponge, frosted with white truffle.", pastry: 80, half: 450, kg: 900 },
      { name: "Chocolate Dry Fruit", desc: "Chocolate truffle with dry fruits between layers of chocolate sponge, garnished with dry fruits.", pastry: 80, half: 500, kg: 1000 },
      { name: "Dark Fantasy Cake", desc: "Chocolate truffle with crushed dark fantasy biscuits between layers of chocolate sponge.", pastry: 80, half: 450, kg: 900 },
      { name: "Chocolate Mocha", desc: "Chocolate mousse with coffee powder between layers of chocolate sponge.", pastry: 80, half: 450, kg: 900 },
      { name: "Belgian Truffle", desc: "Chocolate truffle and caramel between layers of chocolate sponge, frosted with chocolate truffle.", pastry: 80, half: 450, kg: 900 },
      { name: "Truffle Overload", desc: "Chocolate truffle between layers of chocolate sponge, garnished with dark chocolate curls.", pastry: 80, half: 500, kg: 1000 },
    ],
  },
  {
    id: "indian",
    title: "Indian Sweet Flavourous",
    script: "Mithai, reimagined",
    blurb: "Festive Indian sweets turned into cake — saffron, pistachio, falooda and more.",
    image: indian,
    cakes: [
      { name: "Rasmalai", desc: "Fresh cream mixed with crushed rasmalai and rasmalai milk, almonds between vanilla sponge.", pastry: 80, half: 450, kg: 900 },
      { name: "Gulab Jamun", desc: "Fresh cream and crushed gulab jamun with almonds and nuts, frosted with fresh cream.", pastry: 80, half: 450, kg: 900 },
      { name: "Pineapple Almond Cake", desc: "Whipped fresh cream with crushed pineapple pieces, sliced almonds and pineapple on top.", pastry: 80, half: 450, kg: 900 },
      { name: "Kaju Katli", desc: "Fresh cream with crushed kaju katli and sliced almonds between layers of vanilla sponge.", pastry: 80, half: 450, kg: 900 },
      { name: "Kulfi Falooda", desc: "Whipped fresh cream with dry-fruit falooda crush between layers of vanilla sponge.", pastry: 60, half: 400, kg: 800 },
      { name: "Dry Fruit Falooda", desc: "Whipped fresh cream with falooda crush, frosted with whipped fresh cream and dry fruits.", pastry: 80, half: 450, kg: 900 },
      { name: "Red Velvet Cake", desc: "Cream cheese and whipped fresh cream layered in red velvet sponge, frosted with cream cheese.", pastry: 60, half: 400, kg: 800 },
    ],
  },
  {
    id: "fresh",
    title: "Fresh Cream",
    script: "Light, fruity & fluffy",
    blurb: "Cloud-soft vanilla sponge, real fruit fillings and whipped fresh cream.",
    image: fresh,
    cakes: [
      { name: "Pineapple Cake", desc: "Real pineapple and pineapple filling between layers of vanilla sponge, frosted with whipped fresh cream.", pastry: 50, half: 350, kg: 700 },
      { name: "Blueberry Filling Cake", desc: "Blueberry filling mixed between layers of vanilla sponge, frosted with whipped fresh cream.", pastry: 50, half: 350, kg: 700 },
      { name: "Mango Filling Cake", desc: "Mango filling between layers of vanilla sponge, frosted with whipped fresh cream.", pastry: 50, half: 350, kg: 600 },
      { name: "Royal Opera Filling Cake", desc: "Blueberry and pineapple filling mixed between layers of vanilla sponge, whipped fresh cream.", pastry: 50, half: 350, kg: 700 },
      { name: "Butterscotch Cake", desc: "Butterscotch filling and crushed butterscotch nuts between vanilla sponge, whipped fresh cream.", pastry: 50, half: 350, kg: 700 },
      { name: "White Forest Cake", desc: "Fresh cream with strawberry filling, whipped cream, white chocolate shavings and cherries.", pastry: 60, half: 400, kg: 800 },
    ],
  },
];

export const ALL_CAKES = MENU.flatMap((c) => c.cakes.map((k) => ({ ...k, cat: c.id })));

export const REVIEWS = [
  {
    name: "milli patel",
    meta: "3 reviews · 3 photos",
    when: "4 months ago",
    text: "Thank you, The Cake World, for the beautiful cake you made for my kitty party! 🎂✨ The design was absolutely stunning, and the taste was amazing. Everyone loved it and appreciated both its look and flavor. I highly recommend The Cake World for any special occasion. Do give them a try — you won’t be disappointed! 😊❤️",
    short: "The design was absolutely stunning, and the taste was amazing. Everyone loved it and appreciated both its look and flavor.",
  },
  {
    name: "divya Gaikwad",
    meta: "4 reviews · 4 photos",
    when: "2 months ago",
    text: "I always buy cake from here, trust they taste so so good. 😋 And also here you can make own customize cake here — I uploaded some photos of it.",
    short: "I always buy cake from here, trust they taste so so good. And you can make your own customised cake here.",
  },
  {
    name: "Tasmiya Nalband",
    meta: "8 reviews · 3 photos",
    when: "8 months ago",
    text: "Had a great experience with Cake World. We are regular customers and have always received excellent service. The staff is very helpful and friendly, delivery was on time, and the cake tasted absolutely delicious. The quality of their free …",
    short: "We are regular customers and have always received excellent service. Staff is helpful and friendly, delivery was on time, and the cake tasted absolutely delicious.",
  },
];

export const TAGS = [
  { t: "customised cake", n: 6 },
  { t: "fresh cake", n: 4 },
  { t: "red velvet cake", n: 3 },
  { t: "moist cakes", n: 2 },
];

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/custom", label: "Custom Cakes" },
  { to: "/gallery", label: "Gallery" },
  { to: "/story", label: "Our Story" },
  { to: "/reviews", label: "Reviews" },
];
