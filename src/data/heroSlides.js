// Homepage slider. Edit the words, links and photos here; the order
// below is the order on the page. `layout` is one of:
//   'split'  photo on the right, text on a dark panel
//   'photo'  full photo with the text over the bottom
//   'arches' text beside up to three photos in arches
export const heroSlides = [
  {
    id: 'welcome',
    layout: 'split',
    eyebrow: 'Rug making experience near Jaipur',
    headline: 'Your welcome begins with marigolds',
    text: 'Garlands, a tilak and folk music at the haveli door, before you ever reach the loom.',
    cta: { label: 'Book Your Experience', href: '/book' },
    images: [
      {
        src: '/images/hero/slide-welcome.jpg',
        alt: 'Five women in colourful Rajasthani dress holding marigold garlands beside a carved wooden door',
      },
    ],
  },
  {
    id: 'dye-house',
    layout: 'photo',
    headline: 'Watch the yarn take its colour',
    text: 'Step inside a working dye house with the artisans who run it.',
    cta: { label: 'See the Experience', href: '/visit' },
    images: [
      {
        src: '/images/hero/slide-dye-house.jpg',
        alt: 'Guests in marigold garlands watching artisans wring freshly dyed pink yarn above a stone vat',
      },
    ],
  },
  {
    id: 'loom',
    layout: 'arches',
    headline: 'Take a seat at the loom',
    text: 'Weave a few rows and print with carved wooden blocks, with an artisan beside you.',
    cta: { label: 'Book Your Experience', href: '/book' },
    images: [
      {
        src: '/images/hero/slide-weaving.jpg',
        alt: 'A guest in a yellow sari beating down the weft on a colourful kilim',
        position: '38% 50%',
      },
      {
        src: '/images/hero/slide-weaver.jpg',
        alt: 'A weaver and a guest in a red bandhani sari sitting together at the loom',
        position: '42% 40%',
      },
      {
        src: '/images/hero/slide-printing.jpg',
        alt: 'A guest watching an artisan press a carved wooden block onto a cream dhurrie',
        position: '60% 60%',
      },
    ],
  },
  {
    id: 'haveli',
    layout: 'photo',
    headline: 'Crafted in Jaipur. Rooted in tradition.',
    text: 'Timeless textiles and handmade creations, woven with heritage and crafted with care.',
    cta: { label: 'Who We Are', href: '/experience' },
    images: [
      {
        src: '/images/home-hero-haveli-sunset.jpg',
        alt: 'The white and blue painted Vimla haveli with Aravalli hills in the background under a sunset sky in Jaipur, Rajasthan',
      },
    ],
  },
];
