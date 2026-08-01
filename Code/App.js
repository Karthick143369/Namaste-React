import React from "react";
import ReactDom from "react-dom/client";

//CORE REACT ELEMENT
let reactElement = React.createElement(
  "h1",
  { id: "heading" },
  "hello from core react element",
);

//JSX

//inorder to put the next line of code we need to use "()" brackets.
//then only babel can understand this much is jsx.
//jsx uses camelcase

//React normal jsx
const heading = <h1>heading jsx</h1>;
//within ()
const jsxHeader = (
  <h1 id="heading" className="heading" tabIndex={"1"}>
    Hello from jsx
  </h1>
);

//React functioncal component in different ways
const HeadingComponent = () => <h1>React component is here!</h1>;
const HeadingComponent2 = () => <h1>React component 2 is here!</h1>;
const HeadingComponent3 = () => {
  return <h1>React component 3 is here!</h1>;
};

//COMPONENT COMPOSITION
// (component inside component is component compostion)
const HeadingComponent4 = () => (
  <div id="container">
    <HeadingComponent3 />
    <h1 className="componet4">React component 4 is here!</h1>
  </div>
);

const root = ReactDom.createRoot(document.getElementById("root"));
root.render(<HeadingComponent4 />);
