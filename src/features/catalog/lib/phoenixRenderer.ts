/**
 * Dá vida à arte da fênix (WebGL): em vez de mover peças, distorce a imagem com
 * ruído contínuo, que nunca se repete igual. As coordenadas da arte vão de 0 a 1,
 * com o zero no canto superior esquerdo.
 */

const VERTEX_SHADER = `#version 300 es
in vec2 corner;
out vec2 vArt;

// O canvas é 20% maior que a arte, para o balanço não ser cortado. Igual ao Phoenix.module.css.
const float CANVAS_SIZE = 1.2;

void main() {
  gl_Position = vec4(corner, 0.0, 1.0);
  vArt = corner * vec2(0.5, -0.5) * CANVAS_SIZE + 0.5;
}`

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 vArt;
uniform sampler2D image;
uniform float time;
uniform float strength; // 0 é a arte parada, 1 é o movimento completo
out vec4 color;

const vec2 CHEST = vec2(0.52, 0.56);

float random(vec2 cell) {
  vec3 p = fract(vec3(cell.xyx) * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

/** Ruído suave, de -1 a 1. */
float noise(vec2 point) {
  vec2 cell = floor(point);
  vec2 f = fract(point);
  f = f * f * (3.0 - 2.0 * f);
  float top = mix(random(cell), random(cell + vec2(1.0, 0.0)), f.x);
  float bottom = mix(random(cell + vec2(0.0, 1.0)), random(cell + vec2(1.0, 1.0)), f.x);
  return mix(top, bottom, f.y) * 2.0 - 1.0;
}

/** Movimento de chama: redemoinhos grandes com detalhes menores, sempre subindo. */
float flame(vec2 point) {
  vec2 rising = point + vec2(0.0, time * 0.32);
  return noise(rising * 4.0) * 0.65 + noise(rising * 9.0 + vec2(7.3, time * 0.4)) * 0.35;
}

/** Deixa de fora a borda cortada da arte e os arcos dourados dos cantos. */
float visibility(vec2 p) {
  float visible = smoothstep(0.0, 0.14, p.x) * smoothstep(1.0, 0.95, p.x);
  visible *= smoothstep(0.0, 0.05, p.y) * smoothstep(1.0, 0.9, p.y);
  visible *= 1.0 - smoothstep(-0.04, 0.0, p.x - 0.77 - p.y);
  float arc = smoothstep(-0.03, 0.01, p.y - 0.83 - max(0.0, 0.75 - p.x) * 0.8);
  return visible * (1.0 - arc * step(0.5, p.x));
}

void main() {
  // Margem vazia do canvas: evita calcular o fogo onde não há nada.
  vec2 outside = abs(vArt - 0.5);
  if (max(outside.x, outside.y) > 0.54) {
    color = vec4(0.0);
    return;
  }

  // Zero no peito e na cabeça, que ficam firmes; cresce até a ponta das penas.
  float reach = smoothstep(0.12, 0.55, abs(vArt.x - CHEST.x));
  float tail = smoothstep(0.7, 1.0, vArt.y);
  float freedom = max(reach, tail * 0.7);

  // Cada asa segue o próprio vento, e a ponta responde depois do ombro.
  float wing = vArt.x < CHEST.x ? 0.0 : 40.0;
  float breeze = noise(vec2(time * 0.38 - reach * 0.7, wing));
  float drift = noise(vec2(time * 0.22, 80.0));
  vec2 sway = vec2(drift * 0.004, breeze * 0.022 * reach + drift * 0.005);

  vec2 lick = vec2(flame(vArt), flame(vArt + vec2(5.2, 1.3)) * 0.8);
  vec2 source = vArt + (sway + lick * (0.0015 + 0.011 * freedom)) * strength;
  vec4 art = texture(image, source) * visibility(source);

  // O calor também oscila: a luz corre pelas penas junto com as chamas.
  float heat = flame(vArt * 0.7 + vec2(2.0, time * 0.1));
  art.rgb *= 1.0 + heat * 0.2 * strength;

  color = art;
}`

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return shader
}

export interface PhoenixRenderer {
  /** `strength` vai de 0 (arte parada) a 1 (movimento completo). */
  draw: (seconds: number, strength: number) => void
  dispose: () => void
}

/** Retorna null quando o navegador não consegue desenhar a cena. */
export function createPhoenixRenderer(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
): PhoenixRenderer | null {
  const gl = canvas.getContext('webgl2')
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

  const corners = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, corners)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const corner = gl.getAttribLocation(program, 'corner')
  gl.enableVertexAttribArray(corner)
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)

  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

  const time = gl.getUniformLocation(program, 'time')
  const strengthUniform = gl.getUniformLocation(program, 'strength')

  return {
    draw(seconds, strength) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform1f(time, seconds)
      gl.uniform1f(strengthUniform, strength)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    },

    dispose() {
      gl.deleteTexture(texture)
      gl.deleteBuffer(corners)
      for (const shader of shaders) gl.deleteShader(shader)
      gl.deleteProgram(program)
    },
  }
}
