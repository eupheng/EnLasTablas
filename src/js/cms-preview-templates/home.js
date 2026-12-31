import React from "react";

import Jumbotron from "./components/jumbotron";

export default class HomePreview extends React.Component {
  render() {
    const {entry, getAsset} = this.props;
    const image = getAsset(entry.getIn(["data", "image"]));
    const classes = entry.getIn(["data", "classes"]);
    const classList = classes ? classes.toJS() : [];

    return <div>
      <Jumbotron image={image} title={entry.getIn(["data", "title"])} subtitle={entry.getIn(["data", "subtitle"])}/>

      <div className="bg-grey-1 pv4">
        <div className="flex-l mhn1-l ph3 center mw7">
          <h2 className="f2 b lh-title mb2 w-40-l">{entry.getIn(["data", "blurb", "heading"])}</h2>
          <p className="w-60-l mb0">{entry.getIn(["data", "blurb", "text"])}</p>
        </div>
      </div>

      <div className="bg-off-white pv4">
        <div className="ph3 mw7 center">
          <h2 className="f2 b lh-title mb2">{entry.getIn(["data", "intro", "heading"])}</h2>
          <p className="mb4 mw6">{entry.getIn(["data", "intro", "text"])}</p>

          <h2 className="f2 b lh-title mb2">Our Classes</h2>
          <div className="flex-ns flex-wrap mhn2-ns mb3">
            {classList.map((item, i) => <div className="ph2-ns w-50-ns mb4" key={i}>
              <img src={getAsset(item.image)} alt={item.title} className="center db mb3" style={{width: "240px"}}/>
              <p className="ttu f6 b primary mb1">{item.category} &bull; {item.audience}</p>
              <h3 className="f4 b lh-title mb2">{item.title}</h3>
              <p>{item.text}</p>
              <p className="f6 grey-3">
                {item.age ? `${item.age} • ` : ""}{item.schedule} • {item.price}
              </p>
            </div>)}
          </div>
        </div>
      </div>

      <div className="bg-grey-1 pv4">
        <div className="ph3 mw7 center">
          <div className="flex-l mhn2-l">
            <div className="w-40-l ph2-l">
              <h2 className="f2 b lh-title mb2">{entry.getIn(["data", "values", "heading"])}</h2>
              <p>{entry.getIn(["data", "values", "text"])}</p>
            </div>
          </div>
        </div>
      </div>
    </div>;
  }
}
