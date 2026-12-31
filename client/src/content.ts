// ---------------------------------------------------------------------------
// Meghauli Films — real content, gathered from public sources (Dec 2026).
// Sources are listed in the `sources` export below.
// Nothing here is invented: where a fact is reported rather than confirmed
// (budget, opening collection), the copy says so.
// ---------------------------------------------------------------------------

import behuliPoster from "../../meghauli-films-images/client/src/assets/behuli-poster.jpg";
import behuliStill from "../../meghauli-films-images/client/src/assets/behuli-still.jpg";
import behuliStill2 from "../../meghauli-films-images/client/src/assets/behuli-still2.jpg";
import zeroPoster from "../../meghauli-films-images/client/src/assets/zero-degree-poster.jpg";
import zeroHorizontalPoster from "../../meghauli-films-images/client/src/assets/zero-degree-horizontal-poster.jpg";
import zeroStill from "../../meghauli-films-images/client/src/assets/zero-still.jpg";
import zeroHorsePoster from "../../meghauli-films-images/client/src/assets/zero-horse-poster.jpg";
import zeroFreezerPoster from "../../meghauli-films-images/client/src/assets/zero-freezer-poster.jpg";
import zeroSetBanner from "../../meghauli-films-images/client/src/assets/zero-set-banner.jpg";
import zeroWrap from "../../meghauli-films-images/client/src/assets/zero-wrap.jpg";
import zeroSetGroup from "../../meghauli-films-images/client/src/assets/zero-set-group.jpg";
import behuliSetFirstDay from "../../meghauli-films-images/client/src/assets/behuli-set-firstday.jpg";
import behuliStillBijay from "../../meghauli-films-images/client/src/assets/behuli-still-bijay.jpg";
import behuliStillCouple from "../../meghauli-films-images/client/src/assets/behuli-still-couple.jpg";
import behuliStillDance from "../../meghauli-films-images/client/src/assets/behuli-still-dance.jpg";
import behuliStillPuja from "../../meghauli-films-images/client/src/assets/behuli-still-puja.jpg";
import sajanKafle from "../../meghauli-films-images/client/src/assets/sajan-kafle.jpg";
import aakashBaral from "../../meghauli-films-images/client/src/assets/aakash-baral.jpg";

export const house = {
  name: "Meghauli Films",
  nameNote: "Nepali feature films · मेघौली फिल्म्स",
  discipline: "Meghauli Films — a Nepali production banner",
};

export const hero = {
  image: zeroHorizontalPoster,
  alt: "Zero Degree official horizontal teaser poster: Sanisha Bhattarai and Rajan Bhusal on the left, Bijay Baral on a white horse with an electric fan strapped to his back on the right, villagers carrying a wooden box between them — in cinemas Magh 15, Jan 29",
  caption:
    "Zero Degree — official teaser poster. In cinemas Magh 15, 2083 (29 January 2027).",
};

export interface Film {
  slug: string;
  title: string;
  nepaliTitle: string;
  format: string;
  status: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  portrait?: boolean;
  synopsis: string;
  cast: string;
  credits: { role: string; name: string }[];
  facts: string[];
  links: { label: string; url: string }[];
}

export const films: Film[] = [
  {
    slug: "zero-degree",
    title: "Zero Degree",
    nepaliTitle: "जिरो डिग्री",
    format: "Dark comedy · Nepali",
    status: "In cinemas 29 January 2027 (Magh 15, 2083)",
    image: zeroPoster,
    imageAlt:
      "Zero Degree official poster: introducing Rajan Bhusal with Sanisha Bhattarai, holding hands on a hillside porch; villagers carry a wooden box and a man rides a white horse in the lower-right background — in cinemas Magh 15, Jan 29",
    imageCaption:
      "Official poster introducing Rajan Bhusal with Sanisha Bhattarai, released December 2026.",
    portrait: true,
    synopsis:
      "In a remote village the young people have mostly left for work abroad. When an elderly couple dies, their children can't get back in time for the last rites — so a deep freezer has to be carried up a road that doesn't quite exist, to keep the body until they arrive. Ward chairman Punya Chaulagain (Bijay Baral) is in charge of the chaos. As the teaser puts it: “Yo rune film hoina” — this is not a film to cry over.",
    cast: "Bijay Baral as Punya Chaulagain, Sanisha Bhattarai, Rajan Bhusal (acting debut), Basundhara Bhusal, Ramesh Budhathoki, Prakash Ghimire, Lokendra Lekhak, Subash Gajurel, Ram Babu Regmi, Subarna Thapa, Sanjog Rasaili, Prabesh Mahatra Chhetri, Sharda Silwal, Sabina Thapa Chhetri",
    credits: [
      { role: "Story", name: "Rajan Bhusal" },
      { role: "Writer / Director / Producer", name: "Sajan Kafle & Aakash Baral" },
      { role: "Executive producer", name: "Moti Karki" },
      { role: "Cinematography", name: "Nishal Poudel" },
      { role: "Editing", name: "Chanas Pun Magar" },
      { role: "Colour", name: "Rajendra Moktan" },
      { role: "Music", name: "Ankit Babu Adhikari" },
      { role: "Lyrics", name: "Yuvraj Kafle" },
      { role: "Poster design", name: "Royal Bhimsen, Trident Concept" },
      { role: "Distribution", name: "DCN (Kathmandu Valley) · Kuber Cine Distribution (outside)" },
    ],
    facts: [
      "The second film by Sajan Kafle and Aakash Baral, after Behuli from Meghauli — and this time they produce it themselves, under the Meghauli Films banner.",
      "Shot in Armalakot, Dhital, Gharmi and Bagar in Kaski, near Pokhara. Planned for 35 days; wrapped in 37, finishing in Dhital village.",
      "Rajan Bhusal, who directed Actor: Take One, wrote the story and makes his acting debut here.",
      "The teaser arrived in December 2026, along with the song “Manchari”. Follow the film at @ZeroDegreeTheFilm on Facebook and Instagram.",
    ],
    links: [
      { label: "Watch the official teaser", url: "https://www.youtube.com/watch?v=Mvew0m3AXzk" },
      { label: "“Manchari” — official song", url: "https://www.youtube.com/watch?v=w0hvlXf1958" },
    ],
  },
  {
    slug: "behuli-from-meghauli",
    title: "Behuli from Meghauli",
    nepaliTitle: "बेहुली फ्रम मेघौली",
    format: "Comedy-drama · Nepali · 2h 13m",
    status: "Released 3 October 2024",
    image: behuliPoster,
    imageAlt:
      "Behuli from Meghauli theatrical poster: Swastima Khadka in a red sari standing on a tractor, pointing ahead",
    imageCaption: "Theatrical poster, Dashain 2081. Black Horse Pictures & Meghauli Films.",
    portrait: true,
    synopsis:
      "Meena is about thirty, and everyone in Meghauli has an opinion about when she should marry. Her father is set on finding her the perfect groom; Meena is still holding out for the boyfriend she has waited seven years for, now returning from Australia. A family comedy about the pressure to marry — and pushing back against it.",
    cast: "Swastima Khadka, Nischal Basnet, Basundhara Bhusal, Bijay Baral, Rakshya Thapa, Lokendra Lekhak, Siru Bista, Amir Gautam, Simran Khadka, Shishir Siwakoti, Tika Pahari, Prabhakar Sharma, Loonibha Tuladhar, Mukunda Mainali, Ram Babu Regmi",
    credits: [
      { role: "Writer & Director", name: "Sajan Kafle & Aakash Baral" },
      { role: "Producer", name: "Swastima Khadka & Nischal Basnet" },
      { role: "Executive producer", name: "Shankar Pandey & Firoj Khadka" },
      { role: "Production", name: "Black Horse Pictures & Meghauli Films" },
      { role: "Cinematography", name: "Narendra Mainali" },
      { role: "Editing", name: "Nimesh Shrestha" },
      { role: "Background score", name: "Rohit Shakya" },
      { role: "Casting director", name: "Bijay Baral" },
      { role: "Distribution", name: "DCN Nepal & Apple Entertainment" },
    ],
    facts: [
      "The directorial debut of Sajan Kafle and Aakash Baral, produced by — and starring — Swastima Khadka and Nischal Basnet.",
      "Opened on Thursday 3 October 2024 for Ghatasthapana, breaking the usual Friday-release pattern, on a reported 335 screens across Nepal.",
      "Reported budget of about NPR 1.5 crore; the production reported NPR 2.25 crore collected in the first three days.",
      "Songs include “Udaayo Man”, “Chhadke Salam” and “Bihe Garne Ki Nagarne”. The full film is now on YouTube via OSR Movies.",
    ],
    links: [
      { label: "Watch the full film on YouTube", url: "https://www.youtube.com/watch?v=rwKZqvTaT70" },
      { label: "“Chhadke Salam” — official song", url: "https://www.youtube.com/watch?v=u3L5tO04wXM" },
    ],
  },
];

export const about = {
  heading: "Two directors,",
  headingRest: "one banner.",
  paragraphs: [
    "Meghauli Films is the production banner behind Behuli from Meghauli (2024) and Zero Degree (2027) — both written and directed by Sajan Kafle and Aakash Baral, who first met in 2014 at an animation institute in Kathmandu.",
    "Their first film was a leap of faith by its producers: Swastima Khadka and Nischal Basnet produced Behuli from Meghauli under Black Horse Pictures and Meghauli Films, starred in it, and handed direction to two first-timers. It opened across Nepal for Dashain 2081 and found its audience.",
    "For Zero Degree the pair stepped up as producers themselves. The through-line in both films is the same: an ordinary Nepali family, a social pressure everyone recognises — marriage, migration, the last rites — and comedy that comes from the situation rather than jokes pasted on top.",
  ],
  image: zeroStill,
  imageAlt: "Rajan Bhusal and Sanisha Bhattarai in Zero Degree, looking out over the hills",
  imageCaption: "Rajan Bhusal and Sanisha Bhattarai in Zero Degree (2027).",
  principles: [
    {
      title: "Family stories, honestly told",
      text: "Marriage pressure in Behuli from Meghauli, labour migration in Zero Degree — subjects Nepali families live with, played for warmth and comedy rather than melodrama.",
    },
    {
      title: "Shot where the story lives",
      text: "A village in Chitwan for the first film; Armalakot, Dhital, Gharmi and Bagar in Kaski for the second. Real settlements, real hills, no backlot.",
    },
    {
      title: "Ensembles, not just stars",
      text: "Basundhara Bhusal, Bijay Baral, Lokendra Lekhak and a deep bench of character actors carry both films alongside the leads.",
    },
  ],
};

export interface GalleryFrame {
  image: string;
  alt: string;
  caption: string;
  portrait?: boolean;
  /** Portrait crop: the Zero Degree poster is 4:5, Behuli's is 3:4. */
  aspect?: "3/4" | "4/5";
}

export const gallery: GalleryFrame[] = [
  {
    image: zeroPoster,
    alt: "Zero Degree official poster: introducing Rajan Bhusal with Sanisha Bhattarai — in cinemas Magh 15, Jan 29",
    caption: "Zero Degree — official poster (Dec 2026)",
    portrait: true,
    aspect: "4/5",
  },
  {
    image: behuliPoster,
    alt: "Behuli from Meghauli poster: Swastima Khadka on a red tractor",
    caption: "Behuli from Meghauli — theatrical poster",
    portrait: true,
  },
  {
    image: zeroHorsePoster,
    alt: "Zero Degree poster: Bijay Baral as ward chairman Punya Chaulagain on a white horse, holding electric fans",
    caption: "Zero Degree — Bijay Baral poster",
    portrait: true,
    aspect: "4/5",
  },
  {
    image: behuliStill,
    alt: "Swastima Khadka as Meena in Behuli from Meghauli, tractor behind her",
    caption: "Behuli from Meghauli — Meena (still)",
  },
  {
    image: zeroFreezerPoster,
    alt: "Zero Degree illustrated announcement poster: a deep freezer carried across a river on bamboo poles",
    caption: "Zero Degree — illustrated announcement poster",
  },
  {
    image: zeroSetBanner,
    alt: "Zero Degree cast and crew grouped in front of the film's banner on location in Kaski, camera in front",
    caption: "Zero Degree — on set in Kaski",
  },
  {
    image: behuliSetFirstDay,
    alt: "Swastima Khadka and Nischal Basnet at the first-day shoot ceremony of Behuli from Meghauli",
    caption: "Behuli from Meghauli — first day of shoot",
  },
  {
    image: zeroStill,
    alt: "Rajan Bhusal and Sanisha Bhattarai in Zero Degree",
    caption: "Zero Degree — Rajan & Sanisha (still)",
  },
  {
    image: behuliStillBijay,
    alt: "Bijay Baral and fellow cast on a motorbike carrying banana stems in Behuli from Meghauli",
    caption: "Behuli from Meghauli — on the road (still)",
  },
  {
    image: zeroWrap,
    alt: "Zero Degree cast and crew around the camera on the final day of the 37-day shoot",
    caption: "Zero Degree — wrap day, 37 days done",
  },
  {
    image: behuliStillCouple,
    alt: "Swastima Khadka and Nischal Basnet in a quiet moment in Behuli from Meghauli",
    caption: "Behuli from Meghauli — Meena & her groom-to-be (still)",
  },
  {
    image: zeroSetGroup,
    alt: "Zero Degree cast and crew posing with the clapperboard and camera on a hilltop location",
    caption: "Zero Degree — cast & crew on location",
  },
  {
    image: behuliStillDance,
    alt: "Swastima Khadka dancing at a celebration in Behuli from Meghauli",
    caption: "Behuli from Meghauli — the celebration (still)",
  },
  {
    image: behuliStillPuja,
    alt: "Swastima Khadka in a pink sari at a puja in Behuli from Meghauli",
    caption: "Behuli from Meghauli — the puja (still)",
  },
  {
    image: behuliStill2,
    alt: "Family posing for a photo in Behuli from Meghauli",
    caption: "Behuli from Meghauli — the family (still)",
  },
];

export const contact = {
  intro:
    "Distribution, press, festivals, co-production — or you just want to talk about the films. Write here and it will be read. For Zero Degree updates, follow @ZeroDegreeTheFilm on Facebook and Instagram.",
  details: [
    { label: "Banner", value: "Meghauli Films, Nepal" },
    { label: "Now releasing", value: "Zero Degree — 29 January 2027" },
    { label: "Follow", value: "@ZeroDegreeTheFilm (Facebook & Instagram)" },
  ],
  subjects: ["Distribution", "Press", "Festivals", "Co-production", "Other"],
};

// ---------------------------------------------------------------------------
// The directors — Sajan Kafle & Aakash Baral.
// From their Kantipur profile (June 2026) and Nepal Press interview
// (September 2024), plus published writing credits. Nothing invented:
// childhood details, the 2014 meeting, the hostel drafts and the quotes
// below are all as the two of them told it in those interviews.
// ---------------------------------------------------------------------------

export interface Director {
  name: string;
  nepaliName: string;
  origin: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  paragraphs: string[];
  credits: { year: string; title: string; role: string }[];
}

export const directors = {
  heading: "Sajan & Aakash.",
  intro:
    "Meghauli Films is two people. Sajan Kafle and Aakash Baral write together, direct together, and — since Zero Degree — produce together. They met in 2014 wanting to make a film quickly. It took them ten years. This is how they got here.",
  people: [
    {
      name: "Sajan Kafle",
      nepaliName: "सजन काफ्ले",
      origin: "Born and raised in Butwal",
      image: sajanKafle,
      imageAlt: "Portrait of Sajan Kafle in glasses and a blue hoodie, smiling outdoors",
      imageCaption: "Sajan Kafle — writer & director.",
      paragraphs: [
        "Sajan grew up in Butwal writing short stories at school — and, as he told Kantipur, imagining the stories he had put on the page up on a screen. That habit never left him: a story first, written down, then pictured.",
        "He was still living in Butwal when the Behuli from Meghauli script was taking shape, while Aakash was in Kathmandu. When the drafts stalled, Sajan came up to the capital and the two moved into a hostel in Madhya Baneshwor for three or four months, writing until the screenplay was finished — four drafts in that room.",
        "Before directing, he learned the set from inside it: on Bihe Pass (2023), which he and Aakash co-wrote, Sajan also worked as an assistant director.",
      ],
      credits: [
        { year: "2023", title: "Bihe Pass", role: "Story, screenplay & dialogue (with Aakash Baral and Murray Kerr) · assistant director" },
        { year: "2024", title: "Behuli from Meghauli", role: "Writer & director (with Aakash Baral) — directorial debut" },
        { year: "2027", title: "Zero Degree", role: "Writer, director & producer (with Aakash Baral)" },
      ],
    },
    {
      name: "Aakash Baral",
      nepaliName: "आकाश बराल",
      origin: "Born in Nawalparasi, childhood in Palpa",
      image: aakashBaral,
      imageAlt: "Portrait of Aakash Baral in a red shirt outdoors, hills behind him",
      imageCaption: "Aakash Baral — writer & director.",
      paragraphs: [
        "Aakash was born in Nawalparasi and spent much of his childhood at his maternal home in Palpa, where his grandfather was, in Kantipur's words, a mine of stories. Listening came before writing.",
        "He reached directing through screenwriting for other directors: Chapali Height 3, and the screenplay of Nischal Basnet's Dimag Kharab (2023). That work is also how Behuli from Meghauli found its producers — he had written for Swastima Khadka before, so when the script was ready, she was the one they sent it to. Three or four days later she called back: “We'll produce this film ourselves.”",
        "On Zero Degree, producing as well as directing, he has been frank about the weight of it: on the first film Nischal and Swastima carried the producer's load and the two of them only had to be creative; this time, he says, both loads sit on the same head — so they share it between them.",
      ],
      credits: [
        { year: "2022", title: "Chapali Height 3", role: "Writer" },
        { year: "2023", title: "Bihe Pass", role: "Story, screenplay & dialogue (with Sajan Kafle and Murray Kerr)" },
        { year: "2023", title: "Dimag Kharab", role: "Screenplay" },
        { year: "2024", title: "Behuli from Meghauli", role: "Writer & director (with Sajan Kafle) — directorial debut" },
        { year: "2027", title: "Zero Degree", role: "Writer, director & producer (with Sajan Kafle)" },
      ],
    },
  ] as Director[],
  together: [
    {
      year: "2014",
      title: "An animation institute in Kathmandu",
      text: "They met at an animation institute in Kathmandu. Both wanted to make films; a four-year filmmaking course felt like a long way round, and each had arrived with the same shortcut in mind. For a long time they barely spoke. Then, over tea, they discovered their taste in films matched — Nepali cinema had just changed its face after Loot, films like Kabaddi were giving people hope, and the two of them asked: why don't we make a short film?",
    },
    {
      year: "The writing years",
      title: "Scripts for other directors",
      text: "The feature took a decade, so they learned by writing. Together they co-wrote Bihe Pass (2023); Aakash wrote Chapali Height 3 and Dimag Kharab. A film of their own was planned even before Covid, but for one reason or another it kept not happening — they had stories, but couldn't settle on which one to make.",
    },
    {
      year: "Age 29, late one night",
      title: "“Let's make it about marriage”",
      text: "Sajan phoned Aakash: now we really have to make a film. Both were 29, feeling the same pressure their generation feels, and around ten or eleven at night they settled it — a film about the pressure to marry. First they thought of a young man under that pressure, then changed their minds: a man can ignore it, they reasoned, but for a woman society makes it far harder. So the story became a woman approaching thirty. The first draft took five or six months and was shelved; the finished screenplay came later, written side by side in a Baneshwor hostel.",
    },
    {
      year: "2024",
      title: "Behuli from Meghauli",
      text: "They had planned a small budget, their own money, new actors. The numbers said otherwise. Aakash sent the script to Swastima Khadka, whom he had written for before; within days she and Nischal Basnet decided to produce it under Black Horse Pictures and Meghauli Films, and to star in it. Two first-time directors were handed a Dashain release — 335 screens, opening on Ghatasthapana, 3 October 2024.",
    },
    {
      year: "2026–27",
      title: "Zero Degree, on their own banner",
      text: "For their second film they became the producers themselves. Shot in Armalakot, Dhital, Gharmi and Bagar in Kaski — 35 days planned, 37 taken, rain almost every day — it is a dark comedy about migration and last rites, the other pressure Nepali families live with. Aakash's report from the set: however hard the days got, there wasn't a day without laughter; if the audience laughs that much, they'll have succeeded. In cinemas 29 January 2027.",
    },
  ],
  quote: {
    text: "Honestly told stories will be accepted by the audience.",
    attribution: "Sajan Kafle & Aakash Baral, to Kantipur",
  },
};

export const sources: { label: string; url: string }[] = [
  { label: "Behuli from Meghauli — Wikipedia", url: "https://en.wikipedia.org/wiki/Behuli_from_Meghauli" },
  { label: "The Rising Nepal — Behuli from Meghauli released", url: "https://risingnepaldaily.com/news/49961" },
  { label: "Himal Press — 335 screens", url: "https://en.himalpress.com/behuli-from-meghauli-secures-335-screens-across-the-country/" },
  { label: "Makalu Khabar — Zero Degree wraps filming", url: "https://english.makalukhabar.com/zero-degree-wraps-filming-after-37-day-shoot-photos/" },
  { label: "Makalu Khabar — Zero Degree teaser", url: "https://english.makalukhabar.com/zero-degree-teaser-unveiled-bijay-baral-returns-to-comedy-promises-a-film-that-wont-make-you-cry/" },
  { label: "Meropicture — Zero Degree release date", url: "https://en.meropicture.com/news/10453" },
  { label: "NepSamachar — Zero Degree new poster", url: "https://nepsamachar.com/news/zero-degree-rajan-bhusal-acting-debut-sanisha-bhattarai-new-poster" },
  { label: "Kantipur — Sajan & Aakash profile", url: "https://ekantipur.com/entertainment/2026/06/28/one-film-two-pilots-the-flight-from-bride-from-meghauli-to-zero-degrees-03-36.html" },
  { label: "Nepal Press — interview with the directors", url: "https://nepalpress.com/2024/09/25/514481/" },
  { label: "The Film Nepal — Bihe Pass credits", url: "https://www.thefilmnepal.com/movie/bihe-pass/crews" },
  { label: "Dimag Kharab — Wikipedia", url: "https://en.wikipedia.org/wiki/Dimag_Kharab" },
  { label: "Nepal News — Zero Degree wraps filming", url: "https://nepalnews.com/2026/04/21/filming-of-zero-degrees-complete/" },
  { label: "Lens Nepal — Zero Degree wrap", url: "https://www.lensnepal.com/news/zero-degree-endclap.html" },
  { label: "The Film Nepal — Sajan Kafle", url: "https://www.thefilmnepal.com/artist/sajan-kafle" },
  { label: "The Film Nepal — Aakash Baral", url: "https://www.thefilmnepal.com/artist/aakash-baral" },
];
