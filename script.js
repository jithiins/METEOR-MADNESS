let asteroid;
let earthY;
let deflected = false;

function setup() {
  createCanvas(400, 600);
  asteroid = { x: random(50, 350), y: 0, size: 40, speed: 3 };
  earthY = height - 50;
}

function draw() {
  background(0);

  // Earth
  fill(0, 0, 255);
  ellipse(width / 2, earthY, 120, 60);

  // Asteroid
  fill(150, 75, 0);
  ellipse(asteroid.x, asteroid.y, asteroid.size);

  // Move asteroid
  if (!deflected) asteroid.y += asteroid.speed;

  // Collision check
  if (asteroid.y > earthY - 20 && !deflected) {
    document.getElementById("status").innerText = "💥 Impact! Earth Damaged!";
    noLoop();
  }

  // Deflected
  if (deflected) {
    fill(0, 255, 0);
    textSize(24);
    text("🌍 Earth Saved!", 110, height / 2);
  }
}

// Rocket deflection
function deflectAsteroid() {
  asteroid.y = -100; // send asteroid away
  deflected = true;
  document.getElementById("status").innerText = "🚀 Rocket Deflected the Asteroid!";
}
