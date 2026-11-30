const SPEED = 300;

kaplay();
canvas.focus();
const player = add([
  rect(50, 50),
  pos(center()),
  anchor("center"),
  color(0, 150, 255),
  area(),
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
