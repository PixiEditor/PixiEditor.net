
import { onMount, onCleanup } from "solid-js";

interface Props {
    class?: string;
    cubemapSrc?: string;
}

const vsSource = `
attribute vec3 a_position;

uniform mat4 u_mvp;

varying vec3 v_direction;

void main() {
    v_direction = a_position;
    gl_Position = u_mvp * vec4(a_position, 1.0);
}
`;

const fsSource = `
precision highp float;

uniform samplerCube u_cubemap;

varying vec3 v_direction;

void main() {
    gl_FragColor = textureCube(u_cubemap, normalize(v_direction));
}
`;

function createShader(
    gl: WebGLRenderingContext,
    type: number,
    source: string
) {
    const shader = gl.createShader(type);

    if (!shader) return null;

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
    }

    return shader;
}

function perspective(fov: number, aspect: number, near: number, far: number) {
    const f = 1 / Math.tan(fov / 2);
    const nf = 1 / (near - far);

    return new Float32Array([
        f / aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, (far + near) * nf, -1,
        0, 0, 2 * far * near * nf, 0
    ]);
}

function multiply(a: Float32Array, b: Float32Array) {
    const out = new Float32Array(16);

    for (let c = 0; c < 4; c++) {
        for (let r = 0; r < 4; r++) {
            out[c * 4 + r] =
                a[r] * b[c * 4] +
                a[4 + r] * b[c * 4 + 1] +
                a[8 + r] * b[c * 4 + 2] +
                a[12 + r] * b[c * 4 + 3];
        }
    }

    return out;
}

function rotationX(angle: number) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);

    return new Float32Array([
        1, 0, 0, 0,
        0, c, s, 0,
        0, -s, c, 0,
        0, 0, 0, 1
    ]);
}

function rotationY(angle: number) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);

    return new Float32Array([
        c, 0, -s, 0,
        0, 1, 0, 0,
        s, 0, c, 0,
        0, 0, 0, 1
    ]);
}

export default function CubeViewer(props: Props) {
    let canvas!: HTMLCanvasElement;

    onMount(() => {
        const gl = canvas.getContext("webgl");

        if (!gl) return;

        const vertexShader = createShader(gl, gl.VERTEX_SHADER, vsSource);
        const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fsSource);

        if (!vertexShader || !fragmentShader) return;

        const program = gl.createProgram()!;

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.error(gl.getProgramInfoLog(program));
            return;
        }

        gl.useProgram(program);

        const vertices = new Float32Array([
            // Front (+Z)
            -1, -1,  1,  1, -1,  1,  1,  1,  1,
            -1, -1,  1,  1,  1,  1, -1,  1,  1,

            // Back (-Z)
             1, -1, -1, -1, -1, -1, -1,  1, -1,
             1, -1, -1, -1,  1, -1,  1,  1, -1,

            // Right (+X)
             1, -1,  1,  1, -1, -1,  1,  1, -1,
             1, -1,  1,  1,  1, -1,  1,  1,  1,

            // Left (-X)
            -1, -1, -1, -1, -1,  1, -1,  1,  1,
            -1, -1, -1, -1,  1,  1, -1,  1, -1,

            // Top (+Y)
            -1,  1,  1,  1,  1,  1,  1,  1, -1,
            -1,  1,  1,  1,  1, -1, -1,  1, -1,

            // Bottom (-Y)
            -1, -1, -1,  1, -1, -1,  1, -1,  1,
            -1, -1, -1,  1, -1,  1, -1, -1,  1
        ]);

        const buffer = gl.createBuffer()!;

        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

        const position = gl.getAttribLocation(program, "a_position");

        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);

        const cubemap = gl.createTexture()!;

        gl.bindTexture(gl.TEXTURE_CUBE_MAP, cubemap);

        const faces = [
            [gl.TEXTURE_CUBE_MAP_POSITIVE_X, 2, 1],
            [gl.TEXTURE_CUBE_MAP_NEGATIVE_X, 0, 1],
            [gl.TEXTURE_CUBE_MAP_POSITIVE_Y, 1, 2],
            [gl.TEXTURE_CUBE_MAP_NEGATIVE_Y, 1, 0],
            [gl.TEXTURE_CUBE_MAP_POSITIVE_Z, 1, 1],
            [gl.TEXTURE_CUBE_MAP_NEGATIVE_Z, 3, 1]
        ] as const;

        const image = new Image();
        image.src = props.cubemapSrc ?? "";

        let disposed = false;

        image.onload = () => {
            if (disposed) return;

            const size = image.width / 4;

            faces.forEach(([target, x, y]) => {
                const faceCanvas = document.createElement("canvas");
                faceCanvas.width = size;
                faceCanvas.height = size;

                const ctx = faceCanvas.getContext("2d")!;

                ctx.drawImage(
                    image,
                    x * size,
                    (2 - y) * size,
                    size,
                    size,
                    0,
                    0,
                    size,
                    size
                );

                gl.bindTexture(gl.TEXTURE_CUBE_MAP, cubemap);

                gl.texImage2D(
                    target,
                    0,
                    gl.RGBA,
                    gl.RGBA,
                    gl.UNSIGNED_BYTE,
                    faceCanvas
                );
            });

            gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

            gl.uniform1i(gl.getUniformLocation(program, "u_cubemap"), 0);
        };

        const uMvp = gl.getUniformLocation(program, "u_mvp");

        gl.enable(gl.DEPTH_TEST);
        gl.enable(gl.CULL_FACE);
        gl.cullFace(gl.BACK);
        gl.frontFace(gl.CCW);

        let yaw = Math.PI;
        let pitch = -Math.PI / 12;

        let targetYaw = yaw;
        let targetPitch = pitch;

        let dragging = false;
        let lastX = 0;
        let lastY = 0;
        let lastInteraction = performance.now();

        let animationFrame = 0;

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.max(1, Math.round(rect.width * dpr));
            canvas.height = Math.max(1, Math.round(rect.height * dpr));

            gl.viewport(0, 0, canvas.width, canvas.height);
        };

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
        resize();

        const pointerDown = (e: PointerEvent) => {
            dragging = true;
            lastX = e.clientX;
            lastY = e.clientY;
            lastInteraction = performance.now();

            canvas.setPointerCapture(e.pointerId);
            canvas.classList.add("dragging");
        };

        const pointerUp = (e: PointerEvent) => {
            dragging = false;

            if (canvas.hasPointerCapture(e.pointerId)) {
                canvas.releasePointerCapture(e.pointerId);
            }

            canvas.classList.remove("dragging");
        };

        const pointerMove = (e: PointerEvent) => {
            if (!dragging) return;

            targetYaw += (e.clientX - lastX) * 0.005;
            targetPitch += (e.clientY - lastY) * 0.005;

            targetPitch = Math.max(-1.5, Math.min(1.5, targetPitch));

            lastX = e.clientX;
            lastY = e.clientY;

            lastInteraction = performance.now();
        };

        canvas.addEventListener("pointerdown", pointerDown);
        canvas.addEventListener("pointerup", pointerUp);
        canvas.addEventListener("pointercancel", pointerUp);
        canvas.addEventListener("pointermove", pointerMove);

        function render() {
            if (disposed) return;

            const idleTime = (performance.now() - lastInteraction) / 1000;

            if (!dragging && idleTime > 1) {
                targetYaw += 0.002;
            }

            yaw += (targetYaw - yaw) * 0.08;
            pitch += (targetPitch - pitch) * 0.08;

            const aspect = canvas.width / canvas.height;

            const projection = perspective(
                Math.PI / 3,
                aspect,
                0.1,
                100
            );

            const rx = rotationX(pitch);
            const ry = rotationY(yaw);

            const rotation = multiply(rx, ry);

            const view = new Float32Array([
                ...rotation.slice(0, 12),
                0, 0, -5, 1
            ]);

            const mvp = multiply(projection, view);

            gl.clearColor(0.1, 0.1, 0.1, 1);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

            gl.uniformMatrix4fv(uMvp, false, mvp);

            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_CUBE_MAP, cubemap);

            gl.drawArrays(gl.TRIANGLES, 0, vertices.length / 3);

            animationFrame = requestAnimationFrame(render);
        }

        animationFrame = requestAnimationFrame(render);

        onCleanup(() => {
            disposed = true;

            cancelAnimationFrame(animationFrame);
            resizeObserver.disconnect();

            canvas.removeEventListener("pointerdown", pointerDown);
            canvas.removeEventListener("pointerup", pointerUp);
            canvas.removeEventListener("pointercancel", pointerUp);
            canvas.removeEventListener("pointermove", pointerMove);

            image.onload = null;
            image.onerror = null;

            gl.deleteTexture(cubemap);
            gl.deleteBuffer(buffer);
            gl.deleteProgram(program);
            gl.deleteShader(vertexShader);
            gl.deleteShader(fragmentShader);
        });
    });

    return (
        <canvas
            ref={canvas}
            class={props.class ?? ""}
            style={{ "touch-action": "pan-y" }}
        />
    );
}
