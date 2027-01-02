// The rules of the Skynet API, in the order it checks them: first the role, then the flight, then the aircraft.
// Source: backend/app/api/routes and backend/app/services in the Airman repository. The flight and the aircraft are made up.
export const roles = ["Dispatcher", "Maintenance", "Instructor", "Chief instructor", "Cadet", "Admin"] as const;
export type Role = (typeof roles)[number];

export type Flight = { status: string; aircraft: "Grounded" | "Ready" | "Airborne" | "Landed"; defect: boolean };
export const start: Flight = { status: "Scheduled", aircraft: "Grounded", defect: true };

type Action = { name: string; by: Role[]; refuse: (flight: Flight) => string | false; then: Partial<Flight> };
const needs = (status: string) => (flight: Flight) => flight.status !== status && `The flight is ${flight.status.toLowerCase()}. It has to be ${status.toLowerCase()} first.`;

export const actions: Action[] = [
  {
    name: "Release flight", by: ["Dispatcher"], then: { status: "Released" },
    refuse: (flight) => needs("Scheduled")(flight) || (flight.aircraft === "Grounded" && "The aircraft is grounded. Resolve every defect and return it to service before releasing."),
  },
  { name: "Mark airborne", by: ["Dispatcher"], refuse: needs("Released"), then: { status: "Airborne", aircraft: "Airborne" } },
  { name: "Mark landed", by: ["Dispatcher"], refuse: needs("Airborne"), then: { status: "Landed", aircraft: "Landed" } },
  { name: "Resolve defect", by: ["Maintenance"], refuse: ({ defect }) => !defect && "The defect is already resolved.", then: { defect: false } },
  {
    name: "Return to service", by: ["Maintenance"], then: { aircraft: "Ready" },
    refuse: ({ aircraft, defect }) => (aircraft !== "Grounded" && aircraft !== "Landed" ? "The aircraft isn’t grounded." : defect && "The aircraft still has one open defect."),
  },
  { name: "Submit training", by: ["Instructor"], refuse: needs("Landed"), then: { status: "Training submitted" } },
  { name: "Approve training", by: ["Chief instructor"], refuse: ({ status }) => status !== "Training submitted" && "There is no submitted training record to approve.", then: { status: "Training approved" } },
  { name: "Close flight", by: ["Dispatcher", "Chief instructor"], refuse: needs("Training approved"), then: { status: "Closed", aircraft: "Ready" } },
];

export const may = (role: Role, by: readonly Role[]) => role === "Admin" || by.includes(role);

/** The same rights as a table, with the two actions that the toy leaves out. */
export const rights: { name: string; by: readonly Role[] }[] = [
  ...actions.slice(0, 3),
  { name: "Cancel flight", by: ["Dispatcher"] },
  { name: "Report defect", by: ["Dispatcher", "Maintenance", "Instructor"] },
  ...actions.slice(3),
];
