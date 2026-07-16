const heading = React.createElement(
  "h1",
  { id: "heading", newid: "headingNew" },
  "Hellow world from React",
);

const root = ReactDOM.createRoot(document.getElementById("root"));

//if we console it gives an object.
console.log(heading);

//What happens here is render convert the object heading to a html component.
//ReactElemnt(object) => HTML(Browser understand).
root.render(heading);

/**
 * Let's create something like this
 * 
 * 
<div id="parent">
  <div id="child1">
    <h1>Heading 1</h1>
    <h2>Heading 2</h2>
  </div>

  <div id="child2">
    <h1>Heading 1</h1>
    <h2>Heading 2</h2>
  </div>

</div>
 *
 */

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child1" }),
  [
    React.createElement("h1", {}, "Heading1"),
    React.createElement("h1", {}, "Heading2"),
  ],
  React.createElement("div", { id: "child2" }),
  [
    React.createElement("h1", {}, "Heading1"),
    React.createElement("h1", {}, "Heading2"),
  ],
);

root.render(parent);


