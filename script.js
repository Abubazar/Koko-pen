const viewport = document.getElementById("viewport");
const artwork = document.getElementById("artwork");

const objects = [];
let selected = null;
let pointerDown = false;
const pointerPos = { x: 0, y: 0 };

const svgns = "http://www.w3.org/2000/svg";

objects.push(
  {
    id: "first",
    name: "first",
    type: "rect",
    pos: [20, 20],
    size: [300, 300],
    fill: "red",
  },

  {
    id: "second",
    name: "first",
    type: "rect",
    pos: [90, 90],
    size: [300, 300],
    fill: "blue",
  },
);

for (let i = 0; i < objects.length; i++) {
  const obj = objects[i];
  const re = document.createElementNS(svgns, obj.type);
  re.id = obj.id;
  if (obj.type == "rect") {
    re.setAttribute("x", obj.pos[0]);
    re.setAttribute("y", obj.pos[1]);

    re.setAttribute("width", obj.size[0]);
    re.setAttribute("height", obj.size[1]);

    re.setAttribute("fill", obj.fill);

    re.addEventListener("pointerdown", (event) => {
      console.log(obj.id);
      selected = obj.id;
    });

    re.addEventListener("pointermove", (event) => {
      if (pointerDown) {
        const distX = Math.abs(re.getAttribute("x") - pointerPos.x);
        const distY = Math.abs(re.getAttribute("y") - pointerPos.y);
        re.setAttribute("x", pointerPos.x - obj.size[0] / 2);
        re.setAttribute("y", pointerPos.y - obj.size[1] / 2);
      }
    });
  }
  artwork.appendChild(re);
}

viewport.addEventListener("pointerdown", (event) => {
  pointerDown = true;
});
viewport.addEventListener("pointerup", (event) => {
  pointerDown = false;
});
viewport.addEventListener("pointermove", (event) => {
  pointerPos.x = event.clientX;
  pointerPos.y = event.clientY;
});
