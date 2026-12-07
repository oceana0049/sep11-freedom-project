# Tool Learning Log

## Tool: **Kaboom**

## Project: **Freedom project**

---

### 10/25/26:
* learned about the 3 functions, kaboom(), add([]), and loadSprite()

* add() puts something into your game
onKeyDown does an action when you hold a key
onKeyPress does an action when you press a key
onCollide does an action upon colliding

* I had extreme difficulty with tinkering as all the good websites were either blocked, or taken over by AI. 

<!-- 
youtube.com
-->

### 11/8/26:
* coded some basic kaboom and followed the official tutorial.

THINGS I LEARNED:
* components give an object a certain functionality, like human limbs.
* "add" meshes the components together to make a functioning object.
* pos gives a sprite a screen position, area allows it to be detected when it collides with another object, body allows it to fall and jump/
* rect creates a rectangle, which gives it a height of 48 and a width of whatever width is. outline creates an outline of 4 pixels. body isstatic: true makes the object not move, and forces all onjects to stop when touching it. color simply gives it a color, determined by a numerical code.

* CODE SNIPPETS (This code is not mine, i typed it out using the kaboom tutorial.)

* Loading kaboom and the sprite
kaboom()
loadSprite("bean", "sprites/bean.png")

* Loading the bean sprite, and allowing it to jump:
const bean = add([
	sprite("bean"),
	pos(80, 40),
	area(),
	body(),
	])
onKeyPress ("space", () => {
	bean.jump()
})

* Adding the ground:
add([
	rect(width(), 48),
	pos(0, height() - 48),
	outline(4),
	area(),
	body({ isStatic: true }),
	color(127, 200, 255),
])

* Setting the gravity:
setGravity(1600)

* Now, we have a bean that falls and hits a floor, and can jump.

### 11/22/26:
* switched to coding from payground to actual IDE and finished the tutorial.
I did not do much code, I simply coded a circle that can move. but this will be a useful foundation for my actual project.

* SETTING UP & CREATING CIRCLE
const SPEED = 300;

kaplay();
canvas.focus();
const player = add([
  circle(32),
  pos(center()),
  anchor("center"),
  color(0, 150, 255),
]);

* MAKING CIRCLE MOVE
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
### 11/29/26:
* In this learning log, I learned how to make objects dissapear on collision which will be helpful for the peppermints collection in my freedom project. I changed the player to a rectangle, and made a destructible yellow circle that dissappears upon collision with the player.
* MAKING THE CIRCLE
add([
circle(20),
pos(200, 100),
color(255, 255, 0),
area(),
"circle",
]);
* MAKING THE CIRCLE DISSAPPEAR UPON COLLISION
player.onCollide("circle", (c) => {
  destroy(c);
});
### 12/06/26
* I added a body to my player square, and added a wall maze to make it trickier to get to the coin. Here is my code changes
* ADDING A BODY:
const player = add([
  rect(50, 50),
  pos(center()),
  anchor("center"),
  color(0, 150, 255),
  area(),
  body(),
]);
* A WALL FOR EXAMPLE
const wall1 = add([
  rect(40, 400),
  pos(350, 0),
  area(),
  body({ isStatic: true }),
  "wall1",
]);
