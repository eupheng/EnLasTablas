import React from "react";

const formatDate = (value) => {
  if (!value) {
    return "";
  }
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) {
    return value;
  }
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
};

const EventPreview = ({entry}) => {
  const data = entry.get("data");
  const details = [data.get("time"), data.get("location"), data.get("price")].filter(Boolean);

  return <div className="ph3 bg-off-white">
    <div className="center mw6 pv3">
      <h1 className="f2 b lh-title mb2">{data.get("title")}</h1>
      <p className="f4 lh-title mb3">{formatDate(data.get("date"))}</p>
      {details.length > 0 && <p className="mb3">{details.join(" • ")}</p>}
      <p className="mb3">{data.get("description")}</p>
    </div>
  </div>;
};

export default class EventsPreview extends React.Component {
  render() {
    const {entry, widgetFor} = this.props;

    return <div>
      <EventPreview entry={entry} />
      { widgetFor("body") }
    </div>;
  }
}
