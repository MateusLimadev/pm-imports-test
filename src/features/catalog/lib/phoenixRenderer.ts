/**
 * Desenha a arte da fênix sobre uma malha e curva as asas em torno do corpo
 * (WebGL). As coordenadas da arte vão de 0 a 1, com o zero no canto superior esquerdo.
 */

const COLUMNS = 72
const ROWS = 6
/** Onde cada asa encontra o corpo, na horizontal. */
const LEFT_SHOULDER = 0.37
const RIGHT_SHOULDER = 0.65

const VERTEX_SHADER = `#version 300 es
in vec2 art;
uniform float fold;
uniform float time;
out vec2 vArt;
out float vAngle;
out float vReach;

const float LEFT = ${LEFT_SHOULDER};
const float RIGHT = ${RIGHT_SHOULDER};
const float ASPECT = 0.8537; // altura / largura da arte
const float CURL = 3.0;      // curvatura com a asa fechada
const float DROP = 0.8;      // quanto a asa fechada desce, em radianos
const float SHOULDER_Y = 0.56;
const float CAMERA = 1.7;
// O canvas é 20% maior que a arte, para a asa não ser cortada. Igual ao Phoenix.module.css.
const float CANVAS_SIZE = 1.2;

void main() {
  float side = art.x < LEFT ? -1.0 : 1.0;
  float reach = max(max(LEFT - art.x, art.x - RIGHT), 0.0);

  // Enrola a asa em um cilindro. O leve vai e vem é a respiração.
  float curl = fold * CURL + sin(time * 1.4) * 0.12;
  if (abs(curl) < 0.001) curl = 0.001;
  float angle = curl * reach;
  float shoulder = clamp(art.x, LEFT, RIGHT);
  float z = (1.0 - cos(angle)) / curl;

  // Fechada, a asa gira em torno do ombro e desce junto ao corpo.
  float drop = fold * DROP * smoothstep(0.0, 0.3, reach);
  vec2 arm = vec2(sin(angle) / curl, (art.y - SHOULDER_Y) * ASPECT);
  arm = vec2(arm.x * cos(drop) + arm.y * sin(drop), arm.y * cos(drop) + arm.x * sin(drop));
  float x = shoulder + side * arm.x;
  float y = SHOULDER_Y + arm.y / ASPECT;

  float zoom = CAMERA / (CAMERA - z);
  vec2 position = (vec2(x, y) - 0.5) * vec2(2.0, -2.0) * zoom / CANVAS_SIZE;
  gl_Position = vec4(position, 0.0, 1.0);

  vArt = art;
  vAngle = angle;
  vReach = reach / LEFT;
}`

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 vArt;
in float vAngle;
in float vReach;
uniform sampler2D image;
uniform float fold;
uniform float time;
out vec4 color;

void main() {
  // As pontas tremulam como chama; o corpo fica firme.
  float sway = 0.0006 + 0.0022 * vReach;
  vec2 heat = vec2(
    sin(vArt.y * 34.0 + time * 3.1) + sin(vArt.y * 61.0 - time * 4.3),
    cos(vArt.x * 29.0 + time * 2.7)
  ) * sway;
  vec4 art = texture(image, vArt + heat);

  // Dissolve a asa que a arte corta e deixa de fora os arcos dourados dos cantos.
  float visible = smoothstep(0.0, 0.14, vArt.x) * smoothstep(1.0, 0.95, vArt.x);
  visible *= smoothstep(0.0, 0.05, vArt.y) * smoothstep(1.0, 0.9, vArt.y);
  visible *= 1.0 - smoothstep(-0.04, 0.0, vArt.x - 0.77 - vArt.y);
  visible *= 1.0 - smoothstep(-0.03, 0.01, vArt.y - 0.83 - max(0.0, 0.75 - vArt.x) * 0.8)
    * step(0.5, vArt.x);

  // Com a asa fechada, apaga a fumaça que fica acima dela na arte.
  float wingTop = vArt.x < 0.5 ? 0.02 + 0.9 * vArt.x : 0.52 - 1.6 * (vArt.x - 0.7);
  float smoke = smoothstep(0.02, -0.06, vArt.y - wingTop) * smoothstep(0.0, 0.12, vReach);
  visible *= 1.0 - smoke * smoothstep(0.05, 0.6, fold);
  art *= visible;

  // Asa virada para dentro recebe menos luz.
  art.rgb *= mix(0.45, 1.0, cos(vAngle));

  color = art;
}`

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return shader
}

/** Pontos da malha, em linhas de ROWS + 1 por coluna. */
function buildVertices() {
  const vertices: number[] = []
  for (let column = 0; column <= COLUMNS; column++) {
    for (let row = 0; row <= ROWS; row++) vertices.push(column / COLUMNS, row / ROWS)
  }
  return new Float32Array(vertices)
}

/** Do corpo para as pontas: a asa dobrada fica na frente, então é desenhada por último. */
function buildTriangles() {
  const getReach = (column: number) => {
    const center = (column + 0.5) / COLUMNS
    return Math.max(LEFT_SHOULDER - center, center - RIGHT_SHOULDER, 0)
  }
  const columns = Array.from({ length: COLUMNS }, (_, column) => column).sort(
    (a, b) => getReach(a) - getReach(b),
  )
  const triangles = columns.flatMap((column) =>
    Array.from({ length: ROWS }, (_, row) => {
      const corner = column * (ROWS + 1) + row
      const next = corner + ROWS + 1
      return [corner, corner + 1, next, next, corner + 1, next + 1]
    }).flat(),
  )
  return new Uint16Array(triangles)
}

export interface PhoenixRenderer {
  /** `fold` diz quanto as asas estão recolhidas: 0 é toda aberta. */
  draw: (fold: number, seconds: number) => void
  dispose: () => void
}

/** Retorna null quando o navegador não consegue desenhar a cena. */
export function createPhoenixRenderer(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
): PhoenixRenderer | null {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true })
  if (!gl) return null

  const program = gl.createProgram()
  const shaders = [
    compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER),
    compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER),
  ]
  for (const shader of shaders) gl.attachShader(program, shader)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  const vertexBuffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer)
  gl.bufferData(gl.ARRAY_BUFFER, buildVertices(), gl.STATIC_DRAW)
  const art = gl.getAttribLocation(program, 'art')
  gl.enableVertexAttribArray(art)
  gl.vertexAttribPointer(art, 2, gl.FLOAT, false, 0, 0)

  const triangles = buildTriangles()
  const triangleBuffer = gl.createBuffer()
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangleBuffer)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, triangles, gl.STATIC_DRAW)

  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const uniforms = {
    fold: uniform('fold'),
    time: uniform('time'),
  }

  return {
    draw(fold, seconds) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(uniforms.fold, fold)
      gl.uniform1f(uniforms.time, seconds)
      gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0)
    },

    dispose() {
      gl.deleteTexture(texture)
      gl.deleteBuffer(vertexBuffer)
      gl.deleteBuffer(triangleBuffer)
      for (const shader of shaders) gl.deleteShader(shader)
      gl.deleteProgram(program)
    },
  }
}
