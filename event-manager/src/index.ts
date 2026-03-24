import { EventManager } from "./services/EventManager";
import { Event } from "./models/Event";
import { Participant } from "./models/Participant";
import { EventType } from "./models/EventType";

const manager = new EventManager();

// Rendezvény létrehozása (rock koncert)
const event1 = new Event(
  1,
  "Rock koncert",
  "Budapest",
  new Date("2026-05-01"),
  EventType.ROCK_CONCERT
);

manager.createEvent(event1);

// Résztvevők
const p1 = new Participant(1, "Kiss Péter", "peter@email.com");
const p2 = new Participant(2, "Nagy Anna", "anna@email.com");

// Hozzáadás
event1.addParticipant(p1);
event1.addParticipant(p2);

// Lekérdezések
console.log("Összes rendezvény:", manager.getAllEvents());
console.log("Rock koncertek:", manager.getEventsByType(EventType.ROCK_CONCERT));

// Résztvevő törlés
event1.removeParticipant(1);

// Rendezvény törlés
manager.deleteEvent(1);