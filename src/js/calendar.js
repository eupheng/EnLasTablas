const MONTH_LABELS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatLongDate(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

function readEvents(root) {
  const data = root.querySelector("[data-calendar-events]");
  if (!data) {
    return [];
  }

  try {
    const parsed = JSON.parse(data.textContent);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function groupByDate(events) {
  return events.reduce((grouped, event) => {
    grouped[event.date] = grouped[event.date] || [];
    grouped[event.date].push(event);
    return grouped;
  }, {});
}

function createEventCard(event) {
  const card = document.createElement("a");
  card.className = "calendar-event";
  card.href = event.url;

  const title = document.createElement("p");
  title.className = "f5 b lh-title mb1";
  title.textContent = event.title;
  card.appendChild(title);

  const details = [];
  if (event.time) {
    details.push(event.time);
  }
  if (event.location) {
    details.push(event.location);
  }
  if (event.price) {
    details.push(event.price);
  }
  if (details.length) {
    const meta = document.createElement("p");
    meta.className = "mb1 grey-3";
    meta.textContent = details.join(" • ");
    card.appendChild(meta);
  }
  if (event.description) {
    const description = document.createElement("p");
    description.className = "mb0";
    description.textContent = event.description;
    card.appendChild(description);
  }
  if (event.confirmed === false) {
    const badge = document.createElement("p");
    badge.className = "mb0";
    const span = document.createElement("span");
    span.className = "badge badge-tbc";
    span.textContent = "Por confirmar / TBC";
    badge.appendChild(span);
    card.appendChild(badge);
  }

  return card;
}

function initCalendar(root) {
  const events = readEvents(root);
  const eventsByDate = groupByDate(events);

  const titleEl = root.querySelector("[data-calendar-title]");
  const daysEl = root.querySelector("[data-calendar-days]");
  const agendaEl = root.querySelector("[data-calendar-agenda]");
  const agendaTitleEl = root.querySelector("[data-calendar-agenda-title]");
  const prevEl = root.querySelector("[data-calendar-prev]");
  const nextEl = root.querySelector("[data-calendar-next]");
  const todayEl = root.querySelector("[data-calendar-today]");

  if (!titleEl || !daysEl || !agendaEl) {
    return;
  }

  const today = new Date();
  const todayKey = toDateKey(today);
  let viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
  let selectedKey = null;

  const monthLabel = (date) => `${MONTH_LABELS[date.getMonth()]} ${date.getFullYear()}`;

  const renderAgenda = () => {
    agendaEl.innerHTML = "";

    if (selectedKey) {
      const date = parseDateKey(selectedKey);
      agendaTitleEl.textContent = formatLongDate(date);
      const dayEvents = eventsByDate[selectedKey] || [];
      if (!dayEvents.length) {
        const empty = document.createElement("p");
        empty.className = "mb0 grey-3";
        empty.textContent = "No events scheduled for this day.";
        agendaEl.appendChild(empty);
        return;
      }
      dayEvents.forEach((event) => agendaEl.appendChild(createEventCard(event)));
      return;
    }

    agendaTitleEl.textContent = `Events in ${monthLabel(viewDate)}`;
    const monthEvents = events.filter((event) => {
      const eventDate = parseDateKey(event.date);
      return eventDate.getFullYear() === viewDate.getFullYear()
        && eventDate.getMonth() === viewDate.getMonth();
    });

    if (!monthEvents.length) {
      const empty = document.createElement("p");
      empty.className = "mb0 grey-3";
      empty.textContent = "No events scheduled this month.";
      agendaEl.appendChild(empty);
      return;
    }

    monthEvents.forEach((event) => agendaEl.appendChild(createEventCard(event)));
  };

  const renderGrid = () => {
    titleEl.textContent = monthLabel(viewDate);
    daysEl.innerHTML = "";

    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i += 1) {
      const blank = document.createElement("div");
      blank.className = "calendar-day is-empty";
      daysEl.appendChild(blank);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, month, day);
      const key = toDateKey(date);
      const dayEvents = eventsByDate[key] || [];

      const button = document.createElement("button");
      button.type = "button";
      button.className = "calendar-day";
      button.dataset.date = key;
      button.textContent = String(day);

      if (dayEvents.length) {
        button.classList.add("has-events");
        const dot = document.createElement("span");
        dot.className = "calendar-dot";
        button.appendChild(dot);
        button.setAttribute(
          "aria-label",
          `${formatLongDate(date)}, ${dayEvents.length} event${dayEvents.length > 1 ? "s" : ""}`
        );
      } else {
        button.setAttribute("aria-label", formatLongDate(date));
      }

      if (key === todayKey) {
        button.classList.add("is-today");
      }
      if (key === selectedKey) {
        button.classList.add("is-selected");
      }

      button.addEventListener("click", () => {
        selectedKey = selectedKey === key ? null : key;
        renderGrid();
        renderAgenda();
      });

      daysEl.appendChild(button);
    }
  };

  const shiftMonth = (offset) => {
    viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1);
    selectedKey = null;
    renderGrid();
    renderAgenda();
  };

  if (prevEl) {
    prevEl.addEventListener("click", () => shiftMonth(-1));
  }

  if (nextEl) {
    nextEl.addEventListener("click", () => shiftMonth(1));
  }

  if (todayEl) {
    todayEl.addEventListener("click", () => {
      viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
      selectedKey = todayKey;
      renderGrid();
      renderAgenda();
    });
  }

  renderGrid();
  renderAgenda();
}

export default function initCalendars() {
  document.querySelectorAll("[data-calendar]").forEach(initCalendar);
}
