import { agencies, complaintTiers, getAgencyHistory, phaseMeta, projects } from "./data";

type Source = { label: string; href: string };

export type PhaAnswer = {
  paragraphs: string[];
  sources: Source[];
};

const directory = { label: "Agency directory", href: "/agencies" };
const complaints = { label: "Complaint categories and targets", href: "/services#complaints" };
const treeNoc = { label: "Tree protection and NOC rules", href: "/trees#noc" };
const projectSource = { label: "PHA project tracker", href: "/projects" };
const contact = { label: "PHA contact page", href: "/contact" };

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

const districtAliases: Record<string, string[]> = {
  "dg-khan": ["dera ghazi khan", "d g khan"],
};

const complaintAliases: Record<string, string[]> = {
  "Cutting of trees and plants": ["tree cutting", "cut down a tree", "cutting a tree", "cutting trees"],
  "Dangerous swings": ["broken swing", "unsafe swing", "broken swings", "unsafe swings"],
  "Cleanliness and waste": ["litter", "garbage", "trash", "rubbish", "dirty park"],
  "Washrooms": ["washroom", "toilet", "toilets", "restroom"],
  "Lighting and electricity": ["broken lights", "park lights", "streetlights"],
  "Benches and furniture": ["broken bench", "damaged bench", "benches"],
};

const complaintCategories = complaintTiers.flatMap(({ hours, items }) =>
  items.filter((item) => item !== "Other").map((item) => ({
    item,
    hours,
    phrases: [normalize(item), ...(complaintAliases[item] ?? [])],
  })),
);

const projectAliases: Record<string, string[]> = {
  "Gol Bagh (Nasir Bagh) redevelopment": ["nasir bagh", "gol bagh"],
  "Upgrade of 314 Category-C parks": ["category c parks", "314 parks", "park upgrades"],
  "Flowering-tree roads": ["flower avenues", "flowering tree roads"],
  "A nursery in every district": ["district nurseries", "district nursery"],
  "Bagh-e-Jinnah Rose Garden revival": ["rose garden"],
  "Machinery for all 41 Agencies": ["machinery procurement", "buying machinery"],
};

export function answerPhaQuestion(question: string): PhaAnswer {
  const query = ` ${normalize(question)} `;
  const includes = (phrase: string) => query.includes(` ${phrase} `);
  const districts = agencies.filter(({ name, slug }) =>
    [normalize(name), ...(districtAliases[slug] ?? [])].some(includes),
  );
  const districtSources = districts.map(({ name, slug }) => ({
    label: `${name} agency`,
    href: `/agencies/${slug}`,
  }));

  const category = complaintCategories.find(({ phrases }) => phrases.some(includes));
  const isComplaint = /\b(complaints?|reporting|resolution|resolve|helpline)\b/.test(query) ||
    (includes("report") && (category || /\b(problem|issue|park|damage)\b/.test(query)));

  if (isComplaint) {
    const intake = "The Services page publishes complaint categories and their targets. It says the helpline number and complaint portal will be published at launch.";
    return {
      paragraphs: category
        ? [`The published target for “${category.item}” is ${category.hours} hours from assignment to an agency.`, intake]
        : [intake, "Choose the issue on the Services page to see its resolution target."],
      sources: [complaints, ...districtSources, contact],
    };
  }

  if (/\b(tree noc|no objection certificate|tree permit|work near trees)\b/.test(query) ||
      /\b(noc|permission)\b/.test(query) && /\b(trees?|cutting|trim|pruning)\b/.test(query) ||
      /^\s*(how (do|can) i (get|apply for) (a )?)?noc\s*$/.test(query)) {
    return {
      paragraphs: [
        "A public or private project that affects trees needs a written No Objection Certificate from the local Horticulture Agency. Large projects also need an arboricultural impact assessment.",
        districts.length === 1
          ? `Apply to the Horticulture Agency in ${districts[0].name}. The Trees page says online applications are forthcoming.`
          : "Apply to the Horticulture Agency in your district. The Trees page says online applications are forthcoming.",
      ],
      sources: [treeNoc, ...(districtSources.length ? districtSources : [directory])],
    };
  }

  const namedProjects = projects.filter(({ title }) =>
    [normalize(title), ...(projectAliases[title] ?? [])].some(includes),
  );
  if (namedProjects.length || /\b(projects?|initiatives?|upgrades?|redevelopment|procurement)\b/.test(query)) {
    const stage = includes("completed") || includes("finished") ? "Completed"
      : includes("upcoming") || includes("planned") || includes("proposed") ? "Upcoming"
      : includes("in progress") || includes("underway") || includes("under way") ? "In progress"
      : undefined;
    const listed = namedProjects.length ? namedProjects : projects.filter((project) =>
      (!stage || project.stage === stage) &&
      (!districts.length || districts.some(({ name }) => ` ${normalize(project.where)} `.includes(` ${normalize(name)} `))),
    );
    const overview = /\b(projects|initiatives)\b/.test(query);
    return {
      paragraphs: namedProjects.length || (overview && listed.length)
        ? ["The PHA project tracker lists the following.", ...listed.slice(0, 3).map((project) =>
          `${project.title} (${project.where}) — ${project.stage}, ${project.status === "Press" ? "reported" : project.status.toLowerCase()}. ${project.when}. ${project.summary}`)]
        : ["I couldn’t identify that project in the published tracker. Try the project’s name or browse the tracker for its latest published status."],
      sources: [projectSource],
    };
  }

  const districtQuestion = /\b(agency|agencies|district|cover|covers|coverage|responsible|contact|office)\b/.test(query);
  const districtNameOnly = districts.some(({ name, slug }) =>
    [normalize(name), ...(districtAliases[slug] ?? [])].includes(query.trim()),
  );
  if (districts.length && (districtQuestion || districtNameOnly)) {
    return {
      paragraphs: districts.map((agency) => {
        const history = getAgencyHistory(agency);
        return `The PHA directory lists Horticulture Agency ${agency.name}. Status: ${phaseMeta[agency.phase].status}. ${history.label}: ${history.date}.`;
      }),
      sources: districtSources,
    };
  }

  if (/\b(agencies|districts|coverage|directory)\b/.test(query) && !/\b(in|for|covers)\b/.test(query)) {
    return {
      paragraphs: [`The published directory lists ${agencies.length} Horticulture Agencies. Enter a district name to find its agency page.`],
      sources: [directory],
    };
  }

  if (category) {
    return {
      paragraphs: [`The published target for “${category.item}” is ${category.hours} hours from assignment to an agency.`],
      sources: [complaints, ...districtSources],
    };
  }

  return {
    paragraphs: ["I couldn’t find an answer in the public PHA sources for this pilot. Try asking about a district agency, a complaint category, a Tree NOC, or a named project."],
    sources: [directory, complaints, treeNoc, projectSource],
  };
}
