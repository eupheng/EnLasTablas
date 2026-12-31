import React from "react";

const formatDate = (value) => {
  if (!value) {
    return "";
  }
  if (typeof value === "object" && typeof value.getTime === "function") {
    return value.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }
  const [year, month, day] = String(value).split("T")[0].split("-").map(Number);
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

const EventPreview = ({entry, getAsset}) => {
  const data = entry.get("data");
  const details = [data.get("time"), data.get("location"), data.get("price")].filter(Boolean);
  const image = data.get("image") ? getAsset(data.get("image")) : "";

  return <div className="ph3 bg-off-white">
    <div className="center mw6 pv3">
      {image && <img src={image} alt={data.get("title")} className="w-100 mb3" />}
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
      <EventPreview entry={entry} getAsset={this.props.getAsset} />
      { widgetFor("body") }
    </div>;
  }
}
