const SPEED = 300;

kaplay();
canvas.focus();
const player = add([
  rect(50, 50),
  pos(center()),
  anchor("center"),
  color(0, 150, 255),
  area(),
  body(),
]);

onKeyDown("left", () => {
  player.move(-SPEED, 0);
});
onKeyDown("right", () => {
  player.move(SPEED, 0);
});
onKeyDown("up", () => {
  player.move(0, -SPEED);
});
onKeyDown("down", () => {
  player.move(0, SPEED);
});

add([
circle(20),
pos(200, 100),
color(255, 255, 0),
area(),
"circle",
]);
player.onCollide("circle", (c) => {
  destroy(c);
});

const wall1 = add([
  rect(40, 400),
  pos(350, 0),
  area(),
  body({ isStatic: true }),
  "wall1",
]);
const wall2 = add([
  rect(400, 40),
  pos(350, 0),
  area(),
  body({ isStatic: true }),
  "wall2",
]);
const wall3 = add([
  rect(400, 40),
  pos(350, 400),
  area(),
  body({ isStatic: true }),
  "wall3",
]);
const wall4 = add([
  rect(40, 200),
  pos(710, 0),
  area(),
  body({ isStatic: true }),
  "wall4",
]);
const wall5 = add([
  rect(200, 40),
  pos(710, 400),
  area(),
  body({ isStatic: true }),
  "wall5",
]);
const wall6 = add([
  rect(40, 200),
  pos(900, 240),
  area(),
  body({ isStatic: true }),
  "wall6",
]);
const wall7 = add([
  rect(200, 40),
  pos(200, 400),
  area(),
  body({ isStatic: true }),
  "wall7",
]);