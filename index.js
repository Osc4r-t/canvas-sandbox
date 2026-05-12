function cleanNumber(n) {
  const epsilon = 1e-10;

  if (Math.abs(n) < epsilon) {
    return 0;
  }

  return n;
}

function hslToHex(h, s, l) {
  l /= 100;
  const a = s * Math.min(l, 1 - l) / 100;
  const f = n => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}


const canvas = document.querySelector("#canvas");

const height = 2;
const width = 2;
const grid = 360;

canvas.style.width = grid + "px";
canvas.style.height = grid + "px";
canvas.style.backgroundColor = "gray";
canvas.style.position = "relative";
canvas.style.zIndex = "-1px";

canvas.addEventListener("click", ()=>{
    let input = document.querySelector("#input").value;
    console.log(input)
    createCanvas(input)
})

function createCanvas(hue){
    for (let i = 0; i < grid; i+= width){
        for (let j = 0; j < grid; j+= height){
            let auxgrid = document.createElement("div");
            auxgrid.style.height = height + "px";
            auxgrid.style.width = width + "px";
            auxgrid.style.top = i + "px";
            auxgrid.style.left = j + "px";
            auxgrid.style.border = "1px";
            auxgrid.style.borderColor = "black";
            auxgrid.style.backgroundColor = hslToHex(eval(hue),50,50);
            auxgrid.style.position = "absolute";

            canvas.appendChild(auxgrid);
        }
    }
}
