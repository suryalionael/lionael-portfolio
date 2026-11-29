export type Testimonial = {
  /** Her exact words, verbatim. */
  quote: string;
  name: string;
  role: string;
  org: string;
  /** Where the person's name links to. */
  url?: string;
  /** A faithful summary of the source document, never invented. */
  summary?: string;
  /** Short label saying what the summary summarizes. */
  summaryLabel?: string;
  image?: { src: string; alt: string; credit: string; creditUrl?: string };
};

// Real, approved entries only. The section renders nothing while this is
// empty — never add placeholder or invented entries.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Lionael has consistently demonstrated professionalism, reliability, and strong attention to detail.",
    name: "Nel Coloma-Moya, PhD",
    role: "Founder",
    org: "QuickRN",
    url: "https://nelcoloma-moya.ca/",
    summaryLabel: "From her reference letter",
    summary:
      "She confirms that Lionael worked with QuickRN in Toronto from July 2025 as an independent contractor, averaging about 10 hours a week, with the title of Software Developer. She lists his responsibilities as building and maintaining web applications and internal tools such as Aspen OS; developing features, APIs, and automated workflows; cleaning, analyzing, and reporting on organizational data; integrating databases, APIs, and third-party platforms; supporting research and quantitative analysis; evaluating website and social media analytics; and documenting systems for future maintenance.",
    image: {
      src: "/nel-coloma-moya.webp",
      alt: "Portrait of Nel Coloma-Moya",
      credit: "nelcoloma-moya.ca",
      creditUrl: "https://nelcoloma-moya.ca/",
    },
  },
];
