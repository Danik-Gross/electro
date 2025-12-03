let petalCount = 1; 
let maxPetals = 10;
let angleOffset = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(RADIANS);
}

function draw() {
  // прозрачный фон для шлейфа
  background(0, 30);

  // фигура движется за курсором
  translate(mouseX, mouseY);

  // вращение — скорость ×3 пропорционально числу лепестков
  rotate(angleOffset);
  angleOffset += 0.006 * petalCount;

  // дыхание: радиус плавно пульсирует
  let a = 50 + 10 * sin(frameCount * 0.02);
  let baseB = 20; 
  let vibration = 10 * sin(frameCount * 0.05); 
  let b = baseB + vibration;

  // плавные переливы оттенков контура
  let hueShift = (frameCount * 2) % 360;
  colorMode(HSB, 360, 100, 100, 100);

  // свечение: несколько слоёв с разной прозрачностью
  for (let glow = 0; glow < 4; glow++) {
    let dynamicHue = (hueShift + glow * 20 + petalCount * 15) % 360;
    stroke(dynamicHue, 90, 100, 40 - glow * 8);
    strokeWeight(6 - glow); 
    noFill();

    beginShape();
    for (let theta = 0; theta < TWO_PI; theta += 0.02) {
      let noiseFactor = noise(theta * 2, frameCount * 0.01 + glow) * 8;
      let r = a + b * cos(petalCount * theta + glow * 0.2) + noiseFactor;
      let x = r * cos(theta);
      let y = r * sin(theta);
      vertex(x, y);
    }
    endShape(CLOSE);
  }

  // хроматическая аберрация: три смещённых контура (RGB)
  strokeWeight(2);
  noFill();

  stroke(0, 100, 100, 80);   // красный
  drawAberration(a, b, 2, 0);

  stroke(120, 100, 100, 80); // зелёный
  drawAberration(a, b, -2, 0);

  stroke(240, 100, 100, 80); // синий
  drawAberration(a, b, 0, 2);

  colorMode(RGB, 255);
}

function drawAberration(a, b, offsetX, offsetY) {
  beginShape();
  for (let theta = 0; theta < TWO_PI; theta += 0.02) {
    let noiseFactor = noise(theta * 2, frameCount * 0.01) * 5;
    let r = a + b * cos(petalCount * theta) + noiseFactor;
    let x = r * cos(theta) + offsetX;
    let y = r * sin(theta) + offsetY;
    vertex(x, y);
  }
  endShape(CLOSE);
}

function mousePressed() {
  petalCount++;
  if (petalCount > maxPetals) {
    petalCount = 1;
  }
}
