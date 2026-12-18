
import { onMount, onCleanup } from "solid-js";

interface Props {
    class?: string;
    cubemapSrc?: string;
}

const vsSource = `
attribute vec2 a_position;

void main()
{
    gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const fsSource = `
precision highp float;

uniform vec2 u_resolution;
uniform vec2 u_rotation;
uniform sampler2D u_cubemap;

vec3 rotateY(vec3 p, float a)
{
    float c = cos(a);
    float s = sin(a);

    return vec3(
        c * p.x - s * p.z,
        p.y,
        s * p.x + c * p.z
    );
}

vec3 rotateX(vec3 p, float a)
{
    float c = cos(a);
    float s = sin(a);

    return vec3(
        p.x,
        c * p.y - s * p.z,
        s * p.y + c * p.z
    );
}

vec4 sampleCubemap(vec3 dir)
{
    vec3 a = abs(dir);

    vec2 uv;
    vec2 face;

    if (a.x >= a.y && a.x >= a.z)
    {
        if (dir.x > 0.0)
        {
            uv = vec2(-dir.z, dir.y) / a.x;
            face = vec2(2.0, 1.0);
        }
        else
        {
            uv = vec2(dir.z, dir.y) / a.x;
            face = vec2(0.0, 1.0);
        }
    }
    else if (a.y >= a.x && a.y >= a.z)
    {
        if (dir.y > 0.0)
        {
            uv = vec2(dir.x, -dir.z) / a.y;
            face = vec2(1.0, 2.0);
        }
        else
        {
            uv = vec2(dir.x, dir.z) / a.y;
            face = vec2(1.0, 0.0);
        }
    }
    else
    {
        if (dir.z > 0.0)
        {
            uv = vec2(dir.x, dir.y) / a.z;
            face = vec2(1.0, 1.0);
        }
        else
        {
            uv = vec2(-dir.x, dir.y) / a.z;
            face = vec2(3.0, 1.0);
        }
    }

    uv = uv * 0.5 + 0.5;
    uv = (face + uv) / vec2(4.0, 3.0);

    return texture2D(u_cubemap, uv);
}

void main()
{
    vec2 p =
        (gl_FragCoord.xy - u_resolution * 0.5)
        / min(u_resolution.x, u_resolution.y);

    float fovScale = tan(radians(120.0) * 0.5);

    vec3 dir = normalize(vec3(
        p.x * fovScale,
        -p.y * fovScale,
        -1.0
    ));

    dir = rotateX(dir, u_rotation.y);
    dir = rotateY(dir, u_rotation.x);

    gl_FragColor = sampleCubemap(dir);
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

export default function CubemapViewer(props: Props) {
    let canvas!: HTMLCanvasElement;

    onMount(() => {
        const gl = canvas.getContext("webgl");

        if (!gl) {
            console.error("WebGL not supported");
            return;
        }

        const vertexShader = createShader(
            gl,
            gl.VERTEX_SHADER,
            vsSource
        );

        const fragmentShader = createShader(
            gl,
            gl.FRAGMENT_SHADER,
            fsSource
        );

        if (!vertexShader || !fragmentShader) return;

        const program = gl.createProgram();

        if (!program) return;

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.error(gl.getProgramInfoLog(program));
            return;
        }

        gl.useProgram(program);

        const buffer = gl.createBuffer();

        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([
                -1, -1,
                 1, -1,
                -1,  1,
                -1,  1,
                 1, -1,
                 1,  1
            ]),
            gl.STATIC_DRAW
        );

        const pos = gl.getAttribLocation(
            program,
            "a_position"
        );

        gl.enableVertexAttribArray(pos);
        gl.vertexAttribPointer(
            pos,
            2,
            gl.FLOAT,
            false,
            0,
            0
        );

        const cubemapTexture = gl.createTexture();

        const image = new Image();
        image.src = props.cubemapSrc ?? "";

        image.onload = () => {
            if (disposed) return;

            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, cubemapTexture);

            gl.texImage2D(
                gl.TEXTURE_2D,
                0,
                gl.RGBA,
                gl.RGBA,
                gl.UNSIGNED_BYTE,
                image
            );

            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

            gl.uniform1i(
                gl.getUniformLocation(program, "u_cubemap"),
                0
            );
        };

        image.onerror = () => {
            console.error("Failed to load cubemap:", image.src);
        };

        const uResolution = gl.getUniformLocation(
            program,
            "u_resolution"
        );

        const uRotation = gl.getUniformLocation(
            program,
            "u_rotation"
        );

        let yaw = Math.PI;
        let pitch = -Math.PI / 12;

        let targetYaw = Math.PI;
        let targetPitch = -Math.PI / 12;

        let dragging = false;
        let lastX = 0;
        let lastY = 0;
        let lastInteraction = performance.now();

        let disposed = false;
        let animationFrame = 0;

        const isSmallDevice = window.matchMedia(
            "(max-width: 768px)"
        ).matches;

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            const width = Math.max(1, Math.round(rect.width * dpr));
            const height = Math.max(1, Math.round(rect.height * dpr));

            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
            }

            gl.viewport(0, 0, width, height);
            gl.uniform2f(uResolution, width, height);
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

            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;

            targetYaw += dx * 0.005;
            targetPitch += dy * 0.005;

            targetPitch = Math.max(
                -1.5,
                Math.min(1.5, targetPitch)
            );

            lastX = e.clientX;
            lastY = e.clientY;

            lastInteraction = performance.now();
        };

        const preventTouch = (e: TouchEvent) => {
            if (e.target === canvas) {
                e.preventDefault();
            }
        };

        if (!isSmallDevice) {
            canvas.addEventListener("pointerdown", pointerDown);
            canvas.addEventListener("pointerup", pointerUp);
            canvas.addEventListener("pointercancel", pointerUp);
            canvas.addEventListener("pointermove", pointerMove);

            document.body.addEventListener("touchstart", preventTouch, {
                passive: false
            });
            document.body.addEventListener("touchend", preventTouch, {
                passive: false
            });
            document.body.addEventListener("touchmove", preventTouch, {
                passive: false
            });
        }

        function render() {
            if (disposed) return;

            const now = performance.now();
            const idleTime = (now - lastInteraction) / 1000;

            if (!dragging && idleTime > 1.0) {
                targetYaw += 0.002;
            }

            yaw += (targetYaw - yaw) * 0.08;
            pitch += (targetPitch - pitch) * 0.08;

            gl.uniform2f(uRotation, yaw, pitch);
            gl.drawArrays(gl.TRIANGLES, 0, 6);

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

            document.body.removeEventListener("touchstart", preventTouch);
            document.body.removeEventListener("touchend", preventTouch);
            document.body.removeEventListener("touchmove", preventTouch);

            image.onload = null;
            image.onerror = null;

            gl.deleteTexture(cubemapTexture);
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
            style={{
                "touch-action": "pan-y"
            }}
        />
    );
}
