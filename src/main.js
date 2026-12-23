import "./style.css";
import { daysUntil, hoursPerDay } from "./logic/schedules.js";

const entries = [
  { id: 1, type: "exam", subject: "Continuous Delivery", date: "2027-01-20", hours: 10 },
  { id: 2, type: "task", subject: "Native Mobile Development", date: "2027-01-10", hours: 6 },
];

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

function typeLabel(type) {
  if (type === "exam") {
    return "Prüfung";
  }
  return "Aufgabe";
}

function createCard(entry, today) {
  const days = daysUntil(entry.date, today);
  const perDay = hoursPerDay(entry, today);

  const card = createElement("li", "card");
  if (days < 0) {
    card.classList.add("card-past");
  }

  const info = createElement("div", "card-info");
  info.appendChild(createElement("strong", "card-subject", entry.subject));
  info.appendChild(createElement("span", "badge badge-" + entry.type, typeLabel(entry.type)));
  info.appendChild(createElement("p", "card-meta", entry.date + " · " + entry.hours + " h Aufwand"));

  const countdown = createElement("div", "countdown");
  if (days < 0) {
    countdown.appendChild(createElement("span", "countdown-number", "vorbei"));
  } else {
    countdown.appendChild(createElement("span", "countdown-number", String(days)));
    countdown.appendChild(createElement("span", "countdown-label", "Tage"));
    countdown.appendChild(createElement("span", "countdown-hours", perDay + " h pro Tag"));
  }

  card.appendChild(info);
  card.appendChild(countdown);
  return card;
}

function render() {
  const app = document.querySelector("#app");
  const today = new Date();

  const header = createElement("header", "header");
  header.appendChild(createElement("h1", "", "Lernplan"));
  header.appendChild(createElement("p", "subtitle", "Deine Termine und der Lernaufwand pro Tag"));

  const list = createElement("ul", "list");
  for (let i = 0; i < entries.length; i++) {
    list.appendChild(createCard(entries[i], today));
  }

  app.replaceChildren(header, list);
}

render();