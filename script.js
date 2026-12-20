
document.addEventListener("DOMContentLoaded", () => {

    const matrixCanvas = document.getElementById("matrix");
    const particleCanvas = document.getElementById("particles");

    const matrixCtx = matrixCanvas.getContext("2d");
    const ctx = particleCanvas.getContext("2d");

    let width;
    let height;

    // =====================================
    // CANVAS SIZE
    // =====================================

    function resizeCanvas() {

        width = window.innerWidth;
        height = window.innerHeight;

        matrixCanvas.width = width;
        matrixCanvas.height = height;

        particleCanvas.width = width;
        particleCanvas.height = height;

        createMatrixDrops();

        if (started) {
            showScene(currentScene);
        }
    }

    // =====================================
    // MATRIX RAIN ANIMATION
    // =====================================

    const characters =
        "LOVE REHU 01 10 ♥ ♡ CODE 0101";

    let fontSize = 14;
    let columns = 0;
    let drops = [];

    function createMatrixDrops() {

        fontSize = width < 600 ? 11 : 15;

        columns = Math.floor(width / fontSize);

        drops = Array.from(
            { length: columns },
            () => Math.random() * -100
        );
    }

    function drawMatrix() {

        matrixCtx.fillStyle = "rgba(5, 4, 11, 0.13)";

        matrixCtx.fillRect(0, 0, width, height);

        matrixCtx.font = fontSize + "px monospace";

        for (let i = 0; i < drops.length; i++) {

            const char = characters[
                Math.floor(Math.random() * characters.length)
            ];

            matrixCtx.fillStyle =
                Math.random() > 0.94
                    ? "#ffb6dc"
                    : "#c64b91";

            matrixCtx.shadowBlur = 10;
            matrixCtx.shadowColor = "#ff1493";

            matrixCtx.fillText(
                char,
                i * fontSize,
                drops[i] * fontSize
            );

            if (
                drops[i] * fontSize > height &&
                Math.random() > 0.97
            ) {
                drops[i] = 0;
            }

            drops[i] += Math.random() * 0.5 + 0.3;
        }

        matrixCtx.shadowBlur = 0;

        requestAnimationFrame(drawMatrix);
    }

    // =====================================
    // PARTICLE SYSTEM
    // =====================================

    let particles = [];

    let currentScene = 0;
    let started = false;

    const scenes = [
        "3",
        "2",
        "1",
        "YOU",
        "ARE",
        "MY",
        "LOVE",
        "HEART",
        "FINAL"
    ];

    function createParticles(targets) {

        const count = targets.length;

        particles = [];

        for (let i = 0; i < count; i++) {

            particles.push({

                x: Math.random() * width,
                y: Math.random() * height,

                tx: targets[i].x,
                ty: targets[i].y,

                size: Math.random() * 2 + 1.5,

                speed: Math.random() * 0.045 + 0.035,

                phase: Math.random() * Math.PI * 2

            });

        }
    }

    // =====================================
    // TEXT TO PARTICLES
    // =====================================

    function textTargets(lines) {

        const offscreen = document.createElement("canvas");

        offscreen.width = width;
        offscreen.height = height;

        const octx = offscreen.getContext("2d");

        octx.clearRect(0, 0, width, height);

        const fontSize = Math.min(
            width / 5.5,
            height / 3.5,
            130
        );

        octx.textAlign = "center";
        octx.textBaseline = "middle";

        const lineHeight = fontSize * 1.3;

        const totalHeight = lines.length * lineHeight;

        lines.forEach((line, index) => {

            let size = fontSize;

            octx.font = `800 ${size}px Orbitron, monospace`;

            while (
                octx.measureText(line).width > width * 0.86 &&
                size > 12
            ) {

                size -= 2;

                octx.font =
                    `800 ${size}px Orbitron, monospace`;
            }

            octx.fillStyle = "#ffffff";

            octx.fillText(
                line,
                width / 2,
                height / 2 -
                totalHeight / 2 +
                index * lineHeight +
                lineHeight / 2
            );

        });

        const imageData = octx.getImageData(
            0, 0, width, height
        );

        const targets = [];

        const step = width < 600 ? 5 : 7;

        for (let y = 0; y < height; y += step) {

            for (let x = 0; x < width; x += step) {

                const index = (y * width + x) * 4;

                if (imageData.data[index + 3] > 100) {

                    targets.push({
                        x: x,
                        y: y
                    });

                }
            }
        }

        return targets;
    }

    // =====================================
    // PARTICLE HEART
    // =====================================

    function heartTargets() {

        const offscreen = document.createElement("canvas");

        offscreen.width = width;
        offscreen.height = height;

        const octx = offscreen.getContext("2d");

        const size = Math.min(width * 0.75, height * 0.65);

        const cx = width / 2;
        const cy = height / 2;

        const s = size / 32;

        octx.fillStyle = "#ffffff";

        octx.beginPath();

        octx.moveTo(cx, cy + 12 * s);

        octx.bezierCurveTo(
            cx - 18 * s,
            cy - 2 * s,
            cx - 18 * s,
            cy - 13 * s,
            cx - 10 * s,
            cy - 14 * s
        );

        octx.bezierCurveTo(
            cx - 5 * s,
            cy - 15 * s,
            cx,
            cy - 8 * s,
            cx,
            cy - 8 * s
        );

        octx.bezierCurveTo(
            cx + 5 * s,
            cy - 15 * s,
            cx + 10 * s,
            cy - 15 * s,
            cx + 15 * s,
            cy - 10 * s
        );

        octx.bezierCurveTo(
            cx + 22 * s,
            cy,
            cx + 12 * s,
            cy + 9 * s,
            cx,
            cy + 12 * s
        );

        octx.closePath();

        octx.fill();

        const imageData = octx.getImageData(
            0, 0, width, height
        );

        const targets = [];

        const step = width < 600 ? 5 : 7;

        for (let y = 0; y < height; y += step) {

            for (let x = 0; x < width; x += step) {

                const index = (y * width + x) * 4;

                if (imageData.data[index + 3] > 100) {

                    targets.push({
                        x: x,
                        y: y
                    });

                }
            }
        }

        return targets;
    }

    // =====================================
    // CHANGE SCENES
    // =====================================

    function showScene(sceneIndex) {

        currentScene = sceneIndex;

        if (sceneIndex === 7) {

            createParticles(heartTargets());

        } else if (sceneIndex === 8) {

            createParticles(
                textTargets([
                    "I LOVE YOU",
                    "REHU"
                ])
            );

        } else {

            createParticles(
                textTargets([scenes[sceneIndex]])
            );

        }

    }

    // =====================================
    // PARTICLE ANIMATION
    // =====================================

    function animateParticles() {

        ctx.clearRect(0, 0, width, height);

        particles.forEach((particle, index) => {

            const dx = particle.tx - particle.x;
            const dy = particle.ty - particle.y;

            particle.x += dx * particle.speed;
            particle.y += dy * particle.speed;

            particle.phase += 0.035;

            const pulse =
                Math.sin(particle.phase) * 0.5;

            const finalScene = currentScene >= 7;

            const pink = finalScene
                ? "#ff4fa3"
                : index % 4 === 0
                    ? "#ff75bc"
                    : "#fff5d8";

            ctx.beginPath();

            ctx.fillStyle = pink;

            ctx.shadowBlur = 9;

            ctx.shadowColor = pink;

            ctx.arc(
                particle.x,
                particle.y,
                particle.size + pulse,
                0,
                Math.PI * 2
            );

            ctx.fill();

        });

        ctx.shadowBlur = 0;

        requestAnimationFrame(animateParticles);
    }

    // =====================================
    // AUTOMATIC LOVE LETTER SEQUENCE
    // =====================================

    function startLoveLetter() {

        if (started) return;

        started = true;

        showScene(0);

        let index = 0;

        const timings = [
            1800, // 3
            1800, // 2
            1800, // 1
            2200, // YOU
            2200, // ARE
            2200, // MY
            2800, // LOVE
            3500, // HEART
            5500  // FINAL
        ];

        function nextScene() {

            index++;

            if (index >= scenes.length) return;

            showScene(index);

            setTimeout(nextScene, timings[index]);

        }

        setTimeout(nextScene, timings[0]);

    }

    // =====================================
    // INITIALIZE
    // =====================================

    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();

    drawMatrix();

    animateParticles();

    if (document.fonts && document.fonts.ready) {

        document.fonts.ready.then(() => {

            startLoveLetter();

        });

    } else {

        startLoveLetter();

    }

});
