let sketch = function(p) {
    let canvasWidth = 800;
    let canvasHeight = 900;
    
    // Propriedades dos olhos
    let leftEyeX, leftEyeY;
    let rightEyeX, rightEyeY;
    let eyeRadius = 40;
    let pupilRadius = 15;
    let maxPupilDistance = eyeRadius - pupilRadius - 5;
    
    // Propriedades do rosto
    let faceX, faceY;
    let faceRadius = 150;
    
    p.setup = function() {
        let container = document.getElementById('p5-container');
        let sketch_container = p.createCanvas(canvasWidth, canvasHeight);
        sketch_container.parent(container);
        
        // Posição do rosto
        faceX = canvasWidth / 2;
        faceY = canvasHeight / 2 - 50;
        
        // Posição dos olhos
        leftEyeX = faceX - 60;
        leftEyeY = faceY - 40;
        rightEyeX = faceX + 60;
        rightEyeY = faceY - 40;
    };
    
    p.draw = function() {
        // Fundo com gradiente
        drawGradientBackground();
        
        // Desenha o rosto
        drawFace();
        
        // Desenha os olhos
        drawEye(leftEyeX, leftEyeY);
        drawEye(rightEyeX, rightEyeY);
        
        // Desenha a boca (sorriso)
        drawSmile();
    };
    
    function drawGradientBackground() {
        // Simula gradiente com retângulos
        for (let i = 0; i < canvasHeight; i++) {
            let inter = p.map(i, 0, canvasHeight, 0, 1);
            let c = p.lerpColor(
                p.color(240, 220, 180), // Bege claro
                p.color(200, 180, 160), // Bege escuro
                inter
            );
            p.stroke(c);
            p.line(0, i, canvasWidth, i);
        }
        p.noStroke();
    }
    
    function drawFace() {
        // Desenha o rosto circular
        p.fill(245, 220, 200); // Cor de pele
        p.stroke(100, 80, 60);
        p.strokeWeight(3);
        p.circle(faceX, faceY, faceRadius * 2);
        
        // Sombreado no rosto para dar volume
        p.noStroke();
        p.fill(240, 200, 180, 80);
        p.circle(faceX + 40, faceY + 60, faceRadius);
    }
    
    function drawEye(eyeX, eyeY) {
        // Branco do olho
        p.fill(255);
        p.stroke(100, 80, 60);
        p.strokeWeight(2);
        p.circle(eyeX, eyeY, eyeRadius * 2);
        
        // Calcula a posição da pupila seguindo o mouse
        let angle = p.atan2(p.mouseY - eyeY, p.mouseX - eyeX);
        let pupilX = eyeX + p.cos(angle) * maxPupilDistance;
        let pupilY = eyeY + p.sin(angle) * maxPupilDistance;
        
        // Pupila
        p.fill(60, 40, 20);
        p.noStroke();
        p.circle(pupilX, pupilY, pupilRadius * 2);
        
        // Brilho na pupila
        p.fill(255, 255, 255, 200);
        p.circle(pupilX - 5, pupilY - 5, 6);
    }
    
    function drawSmile() {
        // Boca - um sorriso
        p.noFill();
        p.stroke(100, 80, 60);
        p.strokeWeight(3);
        p.arc(faceX, faceY + 80, 80, 60, 0, p.PI);
        
        // Adiciona um pequeno detalhe na boca
        p.fill(220, 150, 150, 150);
        p.noStroke();
        p.arc(faceX, faceY + 80, 80, 60, 0, p.PI);
    }
    
    // Detecta o redimensionamento da janela
    p.windowResized = function() {
        if (p.width > 0 && p.height > 0) {
            // Permite que o canvas seja responsivo
            p.resizeCanvas(p.min(window.innerWidth - 40, 800), p.min(window.innerHeight - 100, 900));
        }
    };
};

// Cria a instância do sketch com novo contexto p5
let myp5 = new p5(sketch);
