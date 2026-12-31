import React from "react";

import Jumbotron from "./components/jumbotron";

export default class EventsPagePreview extends React.Component {
  render() {
    const {entry, getAsset, widgetFor} = this.props;
    const image = getAsset(entry.getIn(["data", "image"]));

    return <div>
      <Jumbotron image={image} title={entry.getIn(["data", "title"])} />
      <div className="mw7 center ph3 pv4">
        {widgetFor("body")}
      </div>
    </div>;
  }
}
