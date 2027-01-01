import { z } from "zod";

export type CmsFieldType = "text" | "textarea" | "image" | "gallery" | "url" | "label";

export type CmsFieldConfig = {
  key: string;
  label: string;
  type: CmsFieldType;
  help?: string;
  required?: boolean;
  maxLength?: number;
  placeholder?: string;
  defaultValue?: string;
  /** Keep an empty value as empty instead of falling back to the default (images and links fall back otherwise). */
  allowBlank?: boolean;
};

export type CmsSectionConfig = {
  key: string;
  label: string;
  description?: string;
  fields: CmsFieldConfig[];
};

export type CmsPageConfig = {
  slug: string;
  label: string;
  publicPath: string;
  sections: CmsSectionConfig[];
  seo: {
    enabled: boolean;
  };
};

/* ── Field helpers ─────────────────────────────────────────────────────────────
 * Every default below is the text or image the site shows today, so a section
 * nobody has edited renders exactly as before.
 * Headings accept *word* to set that word in the italic papaya accent.
 */
const ACCENT_HELP = "Wrap a word in *asterisks* to show it in the italic accent colour.";
const LIST_HELP = "One item per line.";

const text = (key: string, label: string, defaultValue = "", extra: Partial<CmsFieldConfig> = {}): CmsFieldConfig => ({
  key,
  label,
  type: "text",
  defaultValue,
  ...extra,
});
const heading = (key: string, label: string, defaultValue: string): CmsFieldConfig =>
  text(key, label, defaultValue, { help: ACCENT_HELP });
const area = (key: string, label: string, defaultValue = "", extra: Partial<CmsFieldConfig> = {}): CmsFieldConfig => ({
  key,
  label,
  type: "textarea",
  defaultValue,
  ...extra,
});
const list = (key: string, label: string, items: string[]): CmsFieldConfig =>
  area(key, label, items.join("\n"), { help: LIST_HELP });
const image = (key: string, label: string, defaultValue: string, help?: string): CmsFieldConfig => ({
  key,
  label,
  type: "image",
  defaultValue,
  help: help ?? "Upload an image or paste a URL from the Media Library.",
});
/** Several photos, stored one link per line; edited as a thumbnail grid. */
const gallery = (key: string, label: string, photos: string[], help?: string, extra: Partial<CmsFieldConfig> = {}): CmsFieldConfig => ({
  key,
  label,
  type: "gallery",
  defaultValue: photos.join("\n"),
  help,
  ...extra,
});
const BANNER_PHOTOS = [
  "/images/la-amore.jpg", "/images/stay-view.png", "/images/sempre.jpg", "/images/palm-terrace.png",
  "/images/mediterranean-villa.jpg", "/images/casa-sukriti.jpg", "/images/sunset-suite.png", "/images/garden-nook.png",
  "/images/the-fieldhouse.jpg", "/images/coastal-calm.png", "/images/luxury-villas.jpg", "/images/rooms-and-stay.jpg",
];
const link = (key: string, label: string, defaultValue: string, help?: string): CmsFieldConfig => ({
  key,
  label,
  type: "url",
  defaultValue,
  help: help ?? "A page on this site (e.g. /contact) or a full https:// link.",
});

export const cmsPageConfigs: CmsPageConfig[] = [
  /* ─────────────────────────────── Home ─────────────────────────────── */
  {
    slug: "home",
    label: "Home",
    publicPath: "/",
    seo: { enabled: true },
    sections: [
      {
        key: "hero",
        label: "Hero",
        description: "Homepage above-the-fold hero section",
        fields: [
          {
            key: "title",
            label: "Heading",
            type: "text",
            required: true,
            maxLength: 90,
            defaultValue: "Stay where every moment feels like a mood",
          },
          {
            key: "description",
            label: "Paragraph",
            type: "textarea",
            required: true,
            maxLength: 160,
            defaultValue: "Handpicked homes in Goa made for unforgettable getaways",
          },
          {
            key: "ctaLabel",
            label: "CTA Button Text",
            type: "text",
            maxLength: 40,
            defaultValue: "Explore Stays",
          },
          {
            key: "backgroundUrl",
            label: "Hero Background Image",
            type: "image",
            help: "The first slide of the hero slider.",
            defaultValue: "/media/hero/hero-beach.jpg",
          },
          gallery(
            "slides",
            "More Slider Photos",
            [],
            "Shown after the first slide (up to 5). Leave empty to use the lead photo of your stays automatically.",
            { allowBlank: true }
          ),
        ],
      },
      {
        key: "explore_stays",
        label: "Explore Stays Section",
        description: "Heading for the Explore Stays grid",
        fields: [
          {
            key: "heading",
            label: "Heading",
            type: "text",
            required: true,
            defaultValue: "Explore Stays",
          },
        ],
      },
      {
        key: "trending",
        label: "Trending Destinations",
        description: "Heading and link for the destinations row (the cards come from your stays' locations)",
        fields: [
          heading("heading", "Heading", "Trending *destinations*"),
          text("linkLabel", "Link Text", "All locations"),
          link("linkHref", "Link", "/stays"),
        ],
      },
      {
        key: "rooms_and_stay",
        label: "Rooms & Stay Section",
        description: "Heading and description for the Rooms & Stay section",
        fields: [
          {
            key: "label",
            label: "Label (Tag above heading)",
            type: "text",
            defaultValue: "Rooms & Stay",
          },
          {
            key: "heading",
            label: "Heading",
            type: "text",
            required: true,
            defaultValue: "Curated collections",
          },
          {
            key: "description",
            label: "Description",
            type: "textarea",
            defaultValue: "Thoughtfully chosen stays, for every kind of getaway",
          },
          { key: "title1", label: "Title 1 (Luxury Homes)", type: "text" },
          { key: "desc1", label: "Description 1", type: "textarea" },
          { key: "image1", label: "Image 1", type: "image", defaultValue: "/media/curated/sempre.jpg" },
          { key: "title2", label: "Title 2 (Walk to the Beach)", type: "text" },
          { key: "desc2", label: "Description 2", type: "textarea" },
          { key: "image2", label: "Image 2", type: "image", defaultValue: "/media/curated/casa-sukriti.jpg" },
          { key: "title3", label: "Title 3 (Expansive Views)", type: "text" },
          { key: "desc3", label: "Description 3", type: "textarea" },
          { key: "image3", label: "Image 3", type: "image", defaultValue: "/media/curated/the-fieldhouse.jpg" },
          { key: "title4", label: "Title 4 (Romantic Jacuzzi Escapes)", type: "text" },
          { key: "desc4", label: "Description 4", type: "textarea" },
          { key: "image4", label: "Image 4", type: "image", defaultValue: "/media/curated/la-amore.jpg" },
        ],
      },
      {
        key: "leisure_highlights",
        label: "Leisure Highlights",
        description: "Text content for the leisure section",
        fields: [
          { key: "tagline", label: "Tagline", type: "text", defaultValue: "UNWIND WITH US" },
          {
            key: "heading",
            label: "Heading",
            type: "text",
            required: true,
            defaultValue: "More than a stay. A whole lot of stories.",
          },
          {
            key: "description",
            label: "Description",
            type: "textarea",
            defaultValue: "Because the best trips are about everything you do in between.",
          },
          { key: "title1", label: "Title 1", type: "text", defaultValue: "Go beyond the guidebooks" },
          {
            key: "desc1",
            label: "Description 1",
            type: "textarea",
            defaultValue:
              "Secret spots, hidden beaches, beautiful tables and local favourites. Discover the Goa you won't find on every itinerary.",
          },
          { key: "image1", label: "Image 1", type: "image", defaultValue: "/media/leisure/go-beyond-guidebooks.jpg" },
          { key: "title2", label: "Title 2", type: "text", defaultValue: "A little extra, just for you" },
          {
            key: "desc2",
            label: "Description 2",
            type: "textarea",
            defaultValue:
              "Private chefs, relaxing massages, intimate celebrations and thoughtful little surprises. Whatever the occasion, we make it special.",
          },
          { key: "image2", label: "Image 2", type: "image", defaultValue: "/media/leisure/a-little-extra.jpg" },
          { key: "title3", label: "Title 3", type: "text", defaultValue: "Care, beyond the guidebooks" },
          { key: "desc3", label: "Description 3", type: "textarea" },
          { key: "image3", label: "Image 3", type: "image", defaultValue: "/media/leisure/more-than-a-stay.jpg" },
        ],
      },
      {
        key: "testimonials",
        label: "From Our Guests",
        description: "Heading and description for the guest reviews section (reviews are managed in Admin → Testimonials)",
        fields: [
          { key: "heading", label: "Heading", type: "text", required: true, defaultValue: "From Our Guests" },
          {
            key: "description",
            label: "Description",
            type: "textarea",
            defaultValue: "Notes from those who've stayed and returned for more",
          },
        ],
      },
      {
        key: "faq",
        label: "Frequently Asked Questions",
        description: "Heading, button and questions for the homepage FAQ. Leave a question blank to hide it.",
        fields: [
          heading("heading", "Heading", "Frequently asked *questions*"),
          {
            key: "subtitle",
            label: "Subtitle / Description",
            type: "textarea",
            defaultValue: "Quick answers to common questions about staying at Pink Papaya.",
          },
          { key: "ctaLabel", label: "CTA Label", type: "text", defaultValue: "CONTACT CONCIERGE" },
          { key: "ctaHref", label: "CTA Link", type: "text", defaultValue: "/contact" },
          text("q1", "Question 1", "How do I book a stay?"),
          area(
            "a1",
            "Answer 1",
            "Booking is seamlessly handled through our secure online portal. Select your desired destination, choose your dates, and follow the curated checkout process to confirm your reservation. Our concierge team is also available for bespoke booking arrangements."
          ),
          text("q2", "Question 2", "What are check-in and check-out times?"),
          area(
            "a2",
            "Answer 2",
            "Check-in begins from 2:00 PM onwards, and check-out is by 11:00 AM. Early arrivals and late departures are accommodated upon request, subject to villa availability."
          ),
          text("q3", "Question 3", "Is breakfast or food included?"),
          area(
            "a3",
            "Answer 3",
            "Most stays feature private chefs or curated gourmet breakfast options upon request. Complimentary artisanal teas, organic coffee, and bespoke dining menus can be arranged prior to arrival."
          ),
          text("q4", "Question 4", "Can you manage my property or host with you?"),
          area(
            "a4",
            "Answer 4",
            "Yes, we partner with discerning homeowners to manage, curate, and market extraordinary boutique residences. Explore our Partner With Us page or contact our acquisition team to learn more."
          ),
          text("q5", "Question 5"),
          area("a5", "Answer 5"),
          text("q6", "Question 6"),
          area("a6", "Answer 6"),
        ],
      },
    ],
  },

  /* ─────────────────────────────── Stays ─────────────────────────────── */
  {
    slug: "stays",
    label: "Explore Stays",
    publicPath: "/stays",
    seo: { enabled: true },
    sections: [
      {
        key: "hero",
        label: "Stays Hero",
        description: "Hero banner of the Stays page",
        fields: [
          { key: "title", label: "Hero Title", type: "text", defaultValue: "Our Stays" },
          {
            key: "description",
            label: "Hero Description",
            type: "textarea",
            defaultValue: "Curated spaces across Goa — crafted for comfort, style, and unforgettable moments.",
          },
          { key: "backgroundUrl", label: "Background Image", type: "image", defaultValue: "/media/stays/stays-hero.jpg" },
        ],
      },
    ],
  },

  /* ─────────────────────────── Stay detail ─────────────────────────── */
  {
    slug: "stay-detail",
    label: "Stay Detail Pages",
    publicPath: "/stays",
    seo: { enabled: false },
    sections: [
      {
        key: "booking",
        label: "Booking Card",
        description: "The pricing / reserve card beside every stay",
        fields: [
          text("reserveLabel", "Label", "Reserve this stay"),
          text("phone", "Phone", "+91 9226591522"),
          text("email", "Email", "reservations@pinkpapayastays.com"),
          text("instagramLabel", "Instagram Link Text", "Connect on Instagram"),
          link("instagramUrl", "Instagram Link", "https://www.instagram.com/pinkpapayastays/"),
          text("ctaLabel", "Button Text", "Enquire now"),
        ],
      },
      {
        key: "sections",
        label: "Section Headings",
        description: "Headings used on every stay page",
        fields: [
          heading("aboutHeading", "About Heading", "About this *stay*"),
          heading("faqHeading", "FAQ Heading", "Frequently asked *questions*"),
          area("faqDescription", "FAQ Description", "Quick answers to common questions about staying at Pink Papaya."),
          heading("recommendedHeading", "Recommendations Heading", "You might also *love*"),
          text("recommendedLinkLabel", "Recommendations Link Text", "View all stays"),
        ],
      },
    ],
  },

  /* ─────────────────────────────── About ─────────────────────────────── */
  {
    slug: "about",
    label: "About Us",
    publicPath: "/about",
    seo: { enabled: true },
    sections: [
      {
        key: "intro",
        label: "Hero",
        description: "Top banner of the About page",
        fields: [
          heading("title", "Heading", "About Pink Papaya *Stays*"),
          area(
            "subtitle",
            "Description",
            "Architectural sanctuaries designed for the modern wanderer. We blend the warmth of home with the precision of a gallery."
          ),
          image("posterUrl", "Background Image", "/media/about/about-curated-home.jpg", "Shown while the video loads, and if no video is set."),
          {
            ...link(
              "videoUrl",
              "Background Video",
              "/media/videos/about-hero.mp4",
              "Upload an .mp4 to the Media Library and paste its link. Leave blank to show only the image."
            ),
            allowBlank: true,
          },
        ],
      },
      {
        key: "origin",
        label: "The Origin",
        description: "Four short paragraphs beside the heading",
        fields: [
          heading("heading", "Heading", "The *Origin*"),
          text("title1", "Title 1", "Foundation"),
          area(
            "body1",
            "Text 1",
            "Pink Papaya Stays began in Goa in 2021 with a simple idea: vacation homes deserved better management. We set out to bring professionalism, reliability, and attentive care to an industry where homeowners often had to compromise."
          ),
          text("title2", "Title 2", "Our Approach"),
          area(
            "body2",
            "Text 2",
            "We combine modern technology with experienced local teams to deliver thoughtful, hands-on property management. Every home is maintained to high standards, beautifully presented, and cared for with attention to detail."
          ),
          text("title3", "Title 3", "Our Commitment"),
          area(
            "body3",
            "Text 3",
            "For homeowners, our focus is on maximising rental income, protecting their investment, and making ownership effortless. For guests, it's about exceptional homes, seamless service, and stays worth returning to."
          ),
          text("title4", "Title 4", "Our Vision"),
          area(
            "body4",
            "Text 4",
            "What began in Goa is growing into a hospitality brand built on trust, quality, and a more considered approach to hospitality. Our ambition is to make every property we manage a better investment and every stay a memorable experience."
          ),
        ],
      },
      {
        key: "managed",
        label: "Managed Stays",
        description: "The four tiles: photo, revenue chart, inspection figure, concierge",
        fields: [
          heading("heading", "Heading", "Managed *Stays*"),
          text("tile1Title", "Tile 1 Title", "Full-service management"),
          area(
            "tile1Body",
            "Tile 1 Text",
            "End-to-end marketing, guest communication, housekeeping, maintenance, and assistance with local permits and licensing."
          ),
          image("tile1Image", "Tile 1 Photo", "/images/host-care.jpg"),
          text("tile2Title", "Tile 2 Title", "Revenue optimization"),
          area("tile2Body", "Tile 2 Text", "Dynamic pricing and market insights to increase returns."),
          text("tile3Figure", "Tile 3 Figure", "200+"),
          text("tile3FigureLabel", "Tile 3 Figure Caption", "Point inspection"),
          text("tile3Title", "Tile 3 Title", "Rigorous standards"),
          area(
            "tile3Body",
            "Tile 3 Text",
            "Each property passes a detailed 200+ point inspection and a careful selection process emphasizing personality, quality, and comfort before joining our portfolio."
          ),
          text("tile4Title", "Tile 4 Title", "Concierge-level guest experience"),
          area("tile4Body", "Tile 4 Text", "Seamless check-ins, responsive support, and curated local recommendations."),
          image("tile4Image", "Tile 4 Photo", "/images/la-amore.jpg"),
        ],
      },
      {
        key: "curated",
        label: "Curated Homes",
        fields: [
          heading("heading", "Heading", "Curated *Homes*"),
          area(
            "body",
            "Text",
            "At Pink Papaya Stays, we handpick homes defined by distinctive design, premium finishes, and exceptional comfort. Every property undergoes a comprehensive 200+ point inspection covering safety, hygiene, functionality, and presentation. Our standards ensure exceptional stays for guests while helping homeowners protect their property, maximise rental potential, and enjoy the confidence of professional management."
          ),
          image("image", "Photo", "/media/about/about-curated-home.jpg"),
        ],
      },
      {
        key: "lifecycle",
        label: "Lifecycle of Stay",
        description: "The four cards",
        fields: [
          heading("heading", "Heading", "Lifecycle of *Stay*"),
          text("title1", "Card 1 Title", "Stays"),
          area(
            "body1",
            "Card 1 Text",
            "Escape for a break and soak up the atmosphere. Enjoy premium amenities and attentive service, so inviting you may prolong your visit."
          ),
          text("cta1", "Card 1 Link Text", "Discover stays"),
          link("href1", "Card 1 Link", "/stays"),
          text("title2", "Card 2 Title", "Reside"),
          area(
            "body2",
            "Card 2 Text",
            "Residences that adapt to your pace, from compact city pads to expansive beachfront retreats. Settle in long-term or transition between styles with ease."
          ),
          text("cta2", "Card 2 Link Text", "Discover reside"),
          link("href2", "Card 2 Link", "/stays"),
          text("title3", "Card 3 Title", "Belong"),
          area(
            "body3",
            "Card 3 Text",
            "If a location captures your heart, consider ownership. Move in, or generate income by listing it with us. Our team manages every detail."
          ),
          text("cta3", "Card 3 Link Text", "Discover belong"),
          link("href3", "Card 3 Link", "/partner-with-us"),
          text("title4", "Card 4 Title", "Design"),
          area(
            "body4",
            "Card 4 Text",
            "We design interiors that fuse regional character with contemporary comfort, curating bespoke furnishings, refined colour palettes, and layouts that elevate both functionality and aesthetics. We also offer styling for guest-ready spaces."
          ),
          text("cta4", "Card 4 Link Text", "Discover design"),
          link("href4", "Card 4 Link", "/interior"),
        ],
      },
      {
        key: "curators",
        label: "The Curators",
        description: "The three team portraits",
        fields: [
          heading("heading", "Heading", "The *Curators*"),
          text("name1", "Person 1 Name", "Mishika Chowdhary"),
          text("role1", "Person 1 Role", "Founder"),
          image("photo1", "Person 1 Portrait", "/images/mishika.svg"),
          text("name2", "Person 2 Name", "Vanni Sharma"),
          text("role2", "Person 2 Role", "Co-Founder"),
          image("photo2", "Person 2 Portrait", "/images/vani.svg"),
          text("name3", "Person 3 Name", "Shikha Chowdhary"),
          text("role3", "Person 3 Role", "Director & Interior Design"),
          image("photo3", "Person 3 Portrait", "/media/about/shikha.jpg"),
        ],
      },
      {
        key: "cta",
        label: "Closing Banner",
        description: "Heading, button and the moving photos",
        fields: [
          heading("title", "Heading", "Inquire for your *stay.*"),
          area("description", "Description"),
          text("buttonLabel", "Button Text", "Connect With Us"),
          link("buttonHref", "Button Link", "/stays"),
          gallery("photos", "Moving Photos", BANNER_PHOTOS, "The photos that glide up and down beside the text. Use the arrows on a photo to change the order; 6–12 photos look best."),
        ],
      },
    ],
  },

  /* ─────────────────────────── Partner With Us ─────────────────────────── */
  {
    slug: "partner",
    label: "Partner With Us",
    publicPath: "/partner-with-us",
    seo: { enabled: true },
    sections: [
      {
        key: "hero",
        label: "Hero",
        fields: [
          heading("title", "Heading", "Your home deserves good company *and great returns.*"),
          area("description", "Description", "Turn your property into a thoughtfully managed, high-performing holiday home."),
          image("image", "Background Image", "/media/partner/partner-hero.jpg"),
          heading("formTitle", "Form Heading", "Get Started *Today*"),
          area("formDescription", "Form Description", "Tell us about your home and our team will get back to you."),
        ],
      },
      {
        key: "stats",
        label: "Stats",
        description: "The four figures under the hero. A figure with a decimal (like 4.9) shows a star.",
        fields: [
          text("value1", "Figure 1", "50k+"),
          text("label1", "Caption 1", "Happy guests"),
          text("value2", "Figure 2", "4.9"),
          text("label2", "Caption 2", "Guest ratings"),
          text("value3", "Figure 3", "1 in 10"),
          text("label3", "Caption 3", "Homes selected"),
          text("value4", "Figure 4", "24/7"),
          text("label4", "Caption 4", "Guest support"),
        ],
      },
      {
        key: "why",
        label: "Why Host With Us",
        fields: [
          heading("heading", "Heading", "Why Host With *Us?*"),
          area(
            "description",
            "Description",
            "We know your property is more than just an investment. From finding the right guests to taking care of the little details, we manage your home like it's our own home."
          ),
          text("title1", "Point 1 Title", "Hands-On Property Care"),
          area("body1", "Point 1 Text", "Our local team handles housekeeping, maintenance and regular checks to keep your home at its best."),
          text("title2", "Point 2 Title", "Trusted Guests"),
          area("body2", "Point 2 Text", "With clear house rules and thoughtful communication, we ensure your home is treated with care and respect."),
          text("title3", "Point 3 Title", "Maximize Earnings"),
          area("body3", "Point 3 Text", "Dynamic pricing algorithms optimized for premium seasonal demand."),
          image("image", "Photo", "/media/partner/host-care.jpg"),
          text("badgeTitle", "Highlight Card Title", "Trusted Guests"),
          area("badgeBody", "Highlight Card Text", "A multi-step approach ensures your estate is only in the most respectful hands"),
        ],
      },
      {
        key: "cta",
        label: "Closing Banner",
        description: "Heading, button and the moving photos",
        fields: [
          heading("title", "Heading", "Ready to Transform Your *Property?*"),
          area("description", "Description", "Join our exclusive network of hosts and start earning from your property today."),
          text("buttonLabel", "Button Text", "Contact Us"),
          link("buttonHref", "Button Link", "/contact"),
          gallery("photos", "Moving Photos", BANNER_PHOTOS, "The photos that glide up and down beside the text. Use the arrows on a photo to change the order; 6–12 photos look best."),
        ],
      },
    ],
  },

  /* ─────────────────────────────── Interior ─────────────────────────────── */
  {
    slug: "interior",
    label: "Interior",
    publicPath: "/interior",
    seo: { enabled: true },
    sections: [
      {
        key: "hero",
        label: "Hero",
        fields: [
          heading("title", "Heading", "Refined Spaces. Effortlessly Lived In. Designed with precision. *Experienced with ease.*"),
          area(
            "description",
            "Description",
            "Pink Papaya Studio creates interiors where architecture, material, and atmosphere are held in quiet balance. Based in Goa, each space is shaped by light, climate, and landscape—resulting in homes that feel settled, enduring, and complete."
          ),
          text("col1Title", "Column 1 Title", "A Slower Way of Living"),
          area("col1Body", "Column 1 Text", "These are homes defined by absence as much as presence. They hold their composure when unoccupied."),
          text("col2Title", "Column 2 Title", "Philosophy"),
          list("col2List", "Column 2 List", ["Clarity over complexity", "Material honesty", "Measured restraint"]),
          text("buttonLabel", "Button Text", "Enquire Now"),
          link("buttonHref", "Button Link", "#enquire"),
          image("image", "Photo", "/images/coastal-calm.png"),
        ],
      },
      {
        key: "about",
        label: "About",
        fields: [
          heading("heading", "Heading", "*About*"),
          area(
            "intro",
            "Statement",
            "Pink Papaya Studio is a design practice focused on refined residential environments. Our work is guided by proportion, natural light, and the inherent qualities of materials—creating spaces that are both precise and deeply at ease."
          ),
          text("card1Title", "Card 1 Title", "Design & Atmosphere"),
          area(
            "card1Body",
            "Card 1 Text",
            "We begin with space—clear, ordered, and intentional. Materials are chosen for how they perform over time: fabrics that soften, surfaces that acquire depth, and art that brings quiet presence to the space."
          ),
          text("card2Title", "Card 2 Title", "What Defines Our Work"),
          list("card2List", "Card 2 List", [
            "A material language grounded in place",
            "Light as a primary design element",
            "Spatial clarity that supports daily living",
            "Interiors designed to endure, not impress.",
          ]),
          area("card2Closing", "Card 2 Closing Line", "The result is a home that feels quiet, grounded, and complete."),
          image("photo1", "Photo above \"Slower Way of Living\"", "/images/casa-sukriti.jpg"),
          image("photo2", "Photo above Card 1", "/images/about-curated-home.jpg"),
          gallery(
            "principlePhotos",
            "\"What Defines Our Work\" Photos",
            ["/images/partner-hero.jpg", "/images/the-fieldhouse.jpg", "/images/la-amore.jpg", "/images/sempre.jpg"],
            "One photo per line of the Card 2 List, in the same order."
          ),
        ],
      },
      {
        key: "projects",
        label: "Projects",
        description: "Heading for the projects grid (projects are managed in Admin → Interior)",
        fields: [
          heading("heading", "Heading", "*Projects*"),
          area(
            "description",
            "Description",
            "A collection of residences across Goa, designed for both private living and guest stays. Each project is approached as a complete composition—where space, material, and environment exist in balance."
          ),
          text("note", "Side Note", "A detailed portfolio is available upon request."),
        ],
      },
      {
        key: "services",
        label: "Services",
        fields: [
          heading("heading", "Heading", "*Services*"),
          text("description", "Description", "Defined Offerings. Singular Intent."),
          text("service1", "Service 1", "Complete Project Realisation"),
          text("service2", "Service 2", "Furnishing & Spatial Composition"),
          text("service3", "Service 3", "Off-Site Project Oversight"),
          text("service4", "Service 4", "Remote Design Framework"),
          text("service5", "Service 5", "Private Design Advisory"),
          text("service6", "Service 6", "Final Styling & Calibration"),
          heading("closing", "Closing Statement", "Every engagement is guided by the same objective: a space that feels *inevitable.*"),
          image("image", "Photo", "/images/palm-terrace.png"),
        ],
      },
      {
        key: "contact",
        label: "Contact",
        fields: [
          heading("heading", "Heading", "*Contact*"),
          area("description", "Description", "Pink Papaya Studio undertakes a limited number of projects each year. Enquiries."),
          text("tagline", "Tagline", "Each enquiry is considered with intention."),
          image("image", "Photo", "/images/garden-nook.png"),
        ],
      },
      {
        key: "project_cta",
        label: "Project Page Banner",
        description: "Closing banner on each interior project page: heading, button and the moving photos",
        fields: [
          heading("title", "Heading", "Have a project in *mind?*"),
          area("description", "Description", "Let's create something beautiful together. Reach out to us for a consultation."),
          text("buttonLabel", "Button Text", "Get in touch"),
          link("buttonHref", "Button Link", "/contact"),
          gallery("photos", "Moving Photos", BANNER_PHOTOS, "The photos that glide up and down beside the text. Use the arrows on a photo to change the order; 6–12 photos look best."),
        ],
      },
    ],
  },

  /* ─────────────────────────────── Contact ─────────────────────────────── */
  {
    slug: "contact",
    label: "Contact",
    publicPath: "/contact",
    seo: { enabled: true },
    sections: [
      {
        key: "page",
        label: "Contact Details",
        fields: [
          heading("title", "Page Heading", "Get In *Touch*"),
          heading("subheading", "Sub-heading", "Pink Papaya *Stays*"),
          text("phone", "Phone", "+91 9226591522"),
          text("email", "Email", "reservations@pinkpapayastays.com"),
          text("whatsappText", "WhatsApp Text", "Start a chat for quick support."),
          link("whatsappUrl", "WhatsApp Link", "https://wa.me/919226591522"),
        ],
      },
    ],
  },

  /* ─────────────────────────────── Site-wide ─────────────────────────────── */
  {
    slug: "site",
    label: "Site-wide",
    publicPath: "/",
    seo: { enabled: false },
    sections: [
      {
        key: "footer",
        label: "Footer",
        fields: [
          area("tagline", "Tagline", "Thoughtfully designed stays for rest and calm in Goa. Experience the finest curated homes."),
          text("email", "Email", "reservations@pinkpapayastays.com"),
          text("phone", "Phone", "+91 9226591522"),
          link("instagramUrl", "Instagram Link", "https://instagram.com/pinkpapayastays"),
          link("spotifyUrl", "Spotify Link", "https://open.spotify.com/user/31gpo5wly4akyzl22nad4eswknxy?si=tdvrAgcOSaaCw4Z6SEKbSA&utm_source=copy-link"),
          link("linktreeUrl", "Linktree Link", "https://linktr.ee/pinkpapayastays"),
        ],
      },
    ],
  },
];

export function getCmsPageConfig(slug: string): CmsPageConfig | undefined {
  return cmsPageConfigs.find((p) => p.slug === slug);
}

/** A section's default values, used when the CMS can't be reached. */
export function cmsSectionDefaults(slug: string, sectionKey: string): Record<string, string> {
  const section = getCmsPageConfig(slug)?.sections.find((s) => s.key === sectionKey);
  const out: Record<string, string> = {};
  for (const f of section?.fields ?? []) out[f.key] = f.defaultValue ?? "";
  return out;
}

export function cmsSectionSchema(section: CmsSectionConfig) {
  const shape: Record<string, z.ZodTypeAny> = {};
  for (const field of section.fields) {
    let schema = z.string();
    if (field.required) schema = schema.min(1, `${field.label} is required`);
    if (field.maxLength) schema = schema.max(field.maxLength, `${field.label} is too long`);
    shape[field.key] = schema;
  }
  return z.object(shape);
}

export const cmsSeoSchema = z.object({
  title: z.string().max(70).optional().or(z.literal("")),
  description: z.string().max(170).optional().or(z.literal("")),
  keywords: z.array(z.string().max(40)).max(30).optional(),
  ogImageUrl: z.string().max(2048).optional().or(z.literal("")),
});
