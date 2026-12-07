/**
 * ============================================================================
 * AFTERTASTE COFFEE BAR — SECTION 04: THE GALLERY (13-SLOT PHOTO DECK)
 * ============================================================================
 * Manage all 13 stacked photo deck cards from this single file.
 *
 * HOW TO REPLACE A PHOTO:
 *   1. Drop your new image into assets/gallery/ (e.g., gallery-04.jpg).
 *   2. Update `image`, `alt`, `category` ("day" | "night"), `caption`, and `order`.
 *   3. No component or HTML edits required!
 */

window.AFTERTASTE_DATA = window.AFTERTASTE_DATA || {};

window.AFTERTASTE_DATA.gallery = {
  sectionNumber: "04",
  sectionTitle: "THE GALLERY",
  eyebrow: "13 Moments · Drag or Swipe Through The Stack",
  headline: "Daylight leaves to lantern glow.",
  subcopy:
    "Grab the top print and flick it left or right to reveal what lies beneath — from sun-dappled morning windows to warm lanterns under the trees.",
  photos: [
    {
      id: "gallery-01",
      order: 1,
      image: "assets/gallery/gallery-01.jpg",
      category: "night",
      caption: "Lanterns glowing beneath the tree canopy inside our glasshouse corner.",
      alt: "Nighttime corner of Aftertaste Coffee Bar glasshouse with woven hanging lanterns, warm banquette seating, and illuminated tree branches outside."
    },
    {
      id: "gallery-02",
      order: 2,
      image: "assets/gallery/gallery-02.jpg",
      category: "day",
      caption: "Morning light at the window counter — greenery outside, books beside you.",
      alt: "Daytime glasshouse seating along wooden window counter with two bar stools, potted plants, reading shelf, and lush green tree canopy."
    },
    {
      id: "gallery-03",
      order: 3,
      image: "assets/gallery/gallery-03.png",
      category: "night",
      caption: "The illuminated entrance tucked under BTM Layout's banyan canopy.",
      alt: "Nighttime exterior entrance of Aftertaste Coffee Bar showing illuminated signage, circular deer emblem blade sign, and glowing deer logo under trees."
    },
    {
      id: "gallery-04",
      order: 4,
      image: "assets/gallery/gallery-04.png",
      category: "day",
      caption: "Precision pours at the bar — wearing the deer emblem.",
      alt: "Barista in black Aftertaste deer-embroidered apron pouring citrus espresso from a steel pitcher into a glass."
    },
    {
      id: "gallery-05",
      order: 5,
      image: "assets/gallery/gallery-05.jpg",
      category: "day",
      caption: "Golden afternoon sunlight across the wooden window bar.",
      alt: "Sunlight streaming through black-framed glass windows onto a wooden counter, cutlery caddy, and bar stools framed by green leaves."
    },
    {
      id: "gallery-06",
      order: 6,
      image: "assets/gallery/gallery-06.png",
      category: "night",
      caption: "Looking straight up through the glass ceiling into branches and warm lanterns.",
      alt: "View looking upward through the black-framed glass roof of Aftertaste Coffee Bar toward tree canopy and glowing amber hanging lanterns."
    },
    {
      id: "gallery-07",
      order: 7,
      image: "assets/gallery/gallery-07.png",
      category: "day",
      caption: "Layered iced coffee dusted with cocoa, fresh mint, and a warm cookie.",
      alt: "Layered iced coffee drink on a cork coaster with chocolate dusting and mint leaf beside a chocolate chip cookie and green ceramic succulent."
    },
    {
      id: "gallery-08",
      order: 8,
      image: "assets/gallery/gallery-08.png",
      category: "day",
      caption: "Cork coasters and printed menus waiting on the espresso counter.",
      alt: "Close-up of Aftertaste Coffee Bar cork coasters with illustrated deer graphics next to the printed menu."
    },
    {
      id: "gallery-09",
      order: 9,
      image: "assets/gallery/gallery-09.png",
      category: "day",
      caption: "Blueberry Cheesecake Latte — creamy, cold, and layered over espresso.",
      alt: "Overhead view of Blueberry Cheesecake Latte with purple cream foam and biscuit crumble on a cork coaster."
    },
    {
      id: "gallery-10",
      order: 10,
      image: "assets/gallery/gallery-10.png",
      category: "night",
      caption: "Framed botanical deer stories lining the interior wall.",
      alt: "Six black-framed botanical deer artworks arranged on the interior wall above a wooden shelf with glass water jar and plants."
    },
    {
      id: "gallery-11",
      order: 11,
      image: "assets/gallery/gallery-11.png",
      category: "day",
      caption: "A quiet corner for books, infused water, and tree-framed pauses.",
      alt: "Corner wooden shelf holding Discovering Bengaluru and other books, potted plants, and glass water dispenser beneath glasshouse tree views."
    },
    {
      id: "gallery-12",
      order: 12,
      image: "assets/gallery/gallery-12.png",
      category: "day",
      caption: "Sage and cream ceramic cups warmed atop the espresso machine.",
      alt: "Espresso machine lined with sage green and cream ceramic cups in front of the Aftertaste Coffee Bar wall lettering and pastry display."
    },
    {
      id: "gallery-13",
      order: 13,
      image: "assets/gallery/gallery-13.png",
      category: "day",
      caption: "Grinding, weighing, and dialling in every small-batch pour.",
      alt: "Barista at the brew bar operating the coffee grinder next to a gooseneck kettle and pastry display."
    }
  ]
};
