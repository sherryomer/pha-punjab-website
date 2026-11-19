// Photos from the PHA website's Horse and Cattle Show gallery go in /public/show
// and get listed here as { src: "/show/name.jpg", alt: "what the photo shows" }.
export const showPhotos: { src: string; alt: string; wide?: boolean }[] = [
  { src: "/show/opening-ceremony.jpg", alt: "Opening ceremony at Fortress Stadium with laser beams over a lit stage", wide: true },
  { src: "/show/torch-parade.jpg", alt: "Torch-bearing parade crossing the arena at night" },
  { src: "/show/drone-horse.jpg", alt: "Drone light display of a galloping horse" },
  { src: "/show/horse-riders.jpg", alt: "Riders on black and white horses before the stands" },
  { src: "/show/mounted-archery.jpg", alt: "Mounted archer shooting while riding at speed" },
  { src: "/show/float-sunflower.jpg", alt: "Illuminated sunflower float in the night parade" },
  { src: "/show/float-arch.jpg", alt: "Colourful arched float in the parade" },
  { src: "/show/polo.jpg", alt: "Polo match in the arena", wide: true },
  { src: "/show/drone-bull.jpg", alt: "Drone light display of a bull" },
  { src: "/show/dog-show.jpg", alt: "Handler showing a German Shepherd at the international dog show" },
  { src: "/show/husky.jpg", alt: "Husky at the dog show" },
  { src: "/show/cyclothon.jpg", alt: "Cyclothon riders gathered on a Lahore road", wide: true },
  { src: "/show/musicians.jpg", alt: "Folk musicians with drums and pipes on stage" },
  { src: "/show/circus.jpg", alt: "Circus performer with trained dogs" },
  { src: "/show/stage-performance.jpg", alt: "Dancers on the festival main stage" },
  { src: "/show/flags.jpg", alt: "Teams from several countries holding flags, with the Pakistan flag in front" },
];

export const showPosters = [
  { src: "/show/poster-schedule.jpg", alt: "Official event schedule poster for Horse and Cattle Show 2025" },
  { src: "/show/poster-tentpegging.jpg", alt: "International tent pegging poster showing participating countries" },
  { src: "/show/poster-get-ready.jpg", alt: "Get Ready, Lahore! Horse and Cattle Show 2025 poster" },
];

export const showHeadline = "In line with the vision of the Punjab Government, the Parks and Horticulture Authority (PHA) organised the Horse and Cattle Show 2025 in February: opening ceremony on 9 February at Fortress Stadium and closing ceremony on 23 February at Greater Iqbal Park.";

export const showSixteen = ["Opening ceremony", "Float parade", "Flower exhibition", "Tent pegging and mounted archery", "Kabaddi match", "Rustam-e-Punjab wrestling contest", "Music and food festival", "Children's festival", "Sufi festival", "Adventure sports event", "Vintage car show", "Cyclothon", "Punjab Industries and Artisans Expo", "Horse and Cattle Show", "Closing ceremony", "Public entertainment events"];

export const showFacts = {
  first: "1964",
  revived: "February 2025",
  theme: "Unity, Progress, and Restoration of Culture",
};

export const showEditions = [
  { year: "2025", dates: "9 – 23 February 2025", where: "Venues across Lahore, including Fortress Stadium and Greater Iqbal Park", notes: "First international edition in about 30 years, with 70 international teams. Part of Jashn-e-Baharan. A steering committee led by the Senior Provincial Minister prepared it." },
  { year: "2026", dates: "28 March – 18 April 2026 (as scheduled)", where: "Fortress Stadium (opening and horse and cattle exhibition, 3 – 5 April), Lahore Polo Club, Jilani Park, Hazuri Bagh", notes: "Programme as announced before the event; confirm what ran." },
];

export const showActivities = [
  { title: "Livestock", text: "Farmers and breeders bring their best horses and cattle to be judged and shown." },
  { title: "Horse sports", text: "Polo, tent pegging, dressage, archery, spear-throwing and buzkashi." },
  { title: "Flowers and gardens", text: "Flower exhibitions and flower-decoration contests, run by PHA at Jilani Park." },
  { title: "Dog show", text: "An all-breed international dog show at Jilani Park, with 280 dogs from 35 breeds in 2025." },
  { title: "Culture", text: "Float parades, Sufi festival, Punjabi food and music, kabaddi, vintage cars and children's games." },
];
