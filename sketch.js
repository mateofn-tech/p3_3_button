let c = 50;        // tamaño inicial de la esfera
let cSlider;       // slider que controla el tamaño

function setup() {
  // Crear canvas y asignarlo al div "canvasWrapper"
  let canvas = createCanvas(400, 400);
  canvas.parent("canvasWrapper");

  // Crear slider: mínimo 10, máximo 200, inicial 50
  cSlider = createSlider(10, 200, c);
  cSlider.position(10, 10);      // posición en la página
  cSlider.style('width', '200px'); // ancho del slider
}

function draw() {
  // Fondo negro
  background(0);

  // Actualizar tamaño de la esfera desde el slider
  c = cSlider.value();

  // Dibujar la esfera con un color frío
  fill(100, 150, 255); 
  noStroke();
  circle(width / 2, height / 2, c);
}
