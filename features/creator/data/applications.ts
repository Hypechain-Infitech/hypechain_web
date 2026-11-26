export type ApplicationFilter = "All" | "Draft" | "In review" | "Offered" | "Closed";

export const applications: { id: string; campaign: string; submitted: string; compensation: string; status: string; filter: Exclude<ApplicationFilter, "All"> }[] = [
  { id: "aster", campaign: "Aster · Everyday Rituals", submitted: "5 Nov 2026", compensation: "$1,500 fixed", status: "Offer received", filter: "Offered" },
  { id: "fable", campaign: "Fable · Weekend Edit", submitted: "4 Nov 2026", compensation: "$750 fixed", status: "In review", filter: "In review" },
  { id: "noma", campaign: "Noma · Better Mornings", submitted: "3 Nov 2026", compensation: "$1,000 fixed", status: "In review", filter: "In review" },
  { id: "kinfolk", campaign: "Kinfolk · At Home", submitted: "Not submitted", compensation: "$900 fixed", status: "Draft", filter: "Draft" },
  { id: "pace", campaign: "Pace · City Miles", submitted: "22 Oct 2026", compensation: "$600 fixed", status: "Not selected", filter: "Closed" },
  { id: "loom", campaign: "Loom · Layer Up", submitted: "19 Oct 2026", compensation: "$850 fixed", status: "Withdrawn", filter: "Closed" },
];

export const applicationFilters: ApplicationFilter[] = ["All", "Draft", "In review", "Offered", "Closed"];
