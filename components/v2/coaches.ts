/** The coaches exploring their twins, as on the November page. Photos are in /public/v2/coaches. */
export type Founder = {
  name: string;
  /** Role and country, as on the November page. */
  meta: string;
  /** What they are exploring with their twin. */
  uses: string[];
  live: boolean;
  photo: string;
};

export const FOUNDERS: Founder[] = [
  { name: "Vasanth Bhat", meta: "Staff engineer & tech career coach · India", uses: ["Role-plays with twin debrief"], live: true, photo: "vasanth-bhat" },
  { name: "Olga Sinenko", meta: "Real-estate sales coach · UAE", uses: ["Role-plays with twin debrief", "Deal support"], live: true, photo: "olga-sinenko" },
  { name: "Aishwarya Naresh Reganti", meta: "Founder & CEO, LevelUp Labs · US", uses: ["Course Q&A"], live: false, photo: "aishwarya-reganti" },
  { name: "Prathosh A P", meta: "ML professor, IISc · India", uses: ["Course Q&A"], live: false, photo: "prathosh-a-p" },
  { name: "Jameel", meta: "Demand planning interview coach · Canada", uses: ["Role-plays with twin debrief"], live: false, photo: "jameel" },
  { name: "Antoni Lacinai", meta: "Keynote speaker & communication coach · Sweden", uses: ["Role-plays with twin debrief"], live: false, photo: "antoni-lacinai" },
  { name: "Daniele Ponzo", meta: "English coach for IT professionals · Italy", uses: [], live: false, photo: "daniele-ponzo" },
  { name: "Darren Mitchell", meta: "Sales leadership coach · Australia", uses: [], live: false, photo: "darren-mitchell" },
  { name: "Tony Latimer", meta: "CEO & leadership coach · Singapore", uses: ["Course Q&A"], live: false, photo: "tony-latimer" },
  { name: "Marcus Cauchi", meta: "Sales prospecting coach · UK", uses: ["Course Q&A"], live: false, photo: "marcus-cauchi" },
  { name: "Bevan Broadbent", meta: "Founder coach · UK", uses: ["Lead generation"], live: false, photo: "bevan-broadbent" },
  { name: "Flo Akinbiyi", meta: "Communication coach & TEDx speaker · UAE", uses: ["Executive speaking practice"], live: false, photo: "flo-akinbiyi" },
  { name: "Gopal RajGuru", meta: "Sales, leadership & negotiation coach · Switzerland", uses: ["Role-plays with twin debrief", "Course Q&A"], live: false, photo: "gopal-rajguru" },
  { name: "Seán Weafer", meta: "Sales & leadership mentor · Ireland", uses: ["Mentoring", "Role-plays with twin debrief"], live: false, photo: "sean-weafer" },
  { name: "Clive Miller", meta: "Complex B2B sales coach · UK", uses: ["Course Q&A"], live: false, photo: "clive-miller" },
  { name: "Shehzad Mukadam", meta: "Sales trainer · UAE", uses: ["Role-plays with twin debrief", "1:1 coaching"], live: false, photo: "shehzad-mukadam" },
  { name: "Natalie Serebrennik", meta: "Career & executive presence coach · Canada", uses: ["Role-plays with twin debrief"], live: false, photo: "natalie-serebrennik" },
];
