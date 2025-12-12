import React, { useState } from "./react.js";
import { render } from "./react-dom.js";

const div1 = (
  <div className="container" id="app">
    {`Hello`} {`world`}
    <b>bold me</b>
  </div>
);

const div2 = <div>manish</div>;

function Card(props) {
  console.log({ props });
  return (
    <div>
      <p>this is card component</p>
      {props.children}
    </div>
  );
}

// console.log(<Card />);

const fruits = ["mango", "banana", "apple"];

function Card2(props) {
  console.log({ props });
  const [count, setCount] = useState(0);
  return (
    <div>
      <ul>
        {fruits.map((fruit) => (
          <li
            className="list"
            style={{ textAlign: "center", color: "blue" }}
            onclick={() => {
              console.log("clicked");
              setCount(count + 1);
            }}
          >
            {fruit} {count}
          </li>
        ))}
      </ul>
    </div>
  );
}

//render(div1, document.getElementById("root"));

//render([div1, div2, "anish"], document.getElementById("root"));

// render(
//   <Card name="anish">
//     <h1>Anish</h1>
//   </Card>,
//   document.getElementById("root")
// );

render(<Card2 />, document.getElementById("root"));
