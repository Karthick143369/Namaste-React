/**
 * ReactElement is an Object and it becomes the HTML that browser understands
 */


let heading = React.createElement("h1", { id: "heading", newId: "something" }, "Hello world from React:)")

console.log(heading);//This will return an object
let root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);


/** We need to create this
 * 
 * <div class="parent">
    <div class="child">   
      <h1>Iam an h1 tag</h1>
    </div>
  </div>

  in order to create a sibiling we need and array
 */

let Parent = React.createElement("div", { id: "Parent" }, [
    React.createElement("div", { id: "child1" }, [
        React.createElement("h1", {}, "Iam an h1 tag"),
        React.createElement("h2", {}, "Iam an h2 tag")
    ]),
    React.createElement("div", { id: "child2" }, [
        React.createElement("h1", {}, "Iam an h1 tag"),
        React.createElement("h2", {}, "Iam an h2 tag")])
    ]);

root.render(Parent)