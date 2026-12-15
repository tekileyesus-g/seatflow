const fullName: string = "Tekileyesus";
const age: number = 20;
const isActive: boolean = true;

const profilePicture: string | null = null;
let lastLogin: Date | undefined = undefined;

const hobbies: string[] = ["Playing Football", "Reading Book", "Sleeping"];
const hating: Array<string> = ["Debating with father", "Working in bank"];

const different: [string, number, boolean] = ["Teki", 21, true];

type User = {
  readonly id: string;
  name: string;
  section?: number;
};

const user: User = {
  id: "RU2093/17",
  name: "Teki",
};

const userMire: User = {
  id: "RU2289/17",
  name: "Mire",
  section: 2,
};

let id: string | number;

id = "teki";
id = 20;

type reservation = "pending" | "confrimd" | "failed";

let tekiReservation: reservation;

tekiReservation = "pending";
