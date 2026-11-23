const SPEED = 300;

kaplay();
canvas.focus();
const player = add([
  circle(32),
  pos(center()),
  anchor("center"),
  color(0, 150, 255),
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

