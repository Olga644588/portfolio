import React, { Component } from "react";
import Toolbar from "./Toolbar";
import ProjectList from "./ProjectList";
import projects from "./data";

export default class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = { selected: "All" };
  }

  handleSelectFilter = (filter) => {
    this.setState({ selected: filter });
  };

  render() {
    const filters = ["All", "Websites", "Flayers", "Business Cards"];
    const visible =
      this.state.selected === "All"
        ? projects
        : projects.filter((p) => p.category === this.state.selected);

    return (
      <div className="portfolio">
        <Toolbar filters={filters} selected={this.state.selected} onSelectFilter={this.handleSelectFilter} />
        <ProjectList projects={visible} />
      </div>
    );
  }
}
