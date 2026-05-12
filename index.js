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


const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");


const h = 1;
const w = 1;
const height = 720;
const width = 720;

canvas.width = width;
canvas.height = height;

canvas.addEventListener("click", ()=>{
    let input = document.querySelector("#input").value;
    createCanvas(input)
})

function createCanvas(hue){
    for (let i = 0; i < width; i+= w){
        for (let j = 0; j < height; j+= h){
            ctx.fillStyle = hslToHex(eval(hue), 50, 50);
            ctx.fillRect(j, i, width, height);
        }
    }
}
