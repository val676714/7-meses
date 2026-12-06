// 1. CONFIGURA AQUÍ LA FECHA EN QUE EMPEZARON (Formato: 'AAAA-MM-DDTHH:MM:SS')
const fechaInicio = new Date('2026-05-08T00:00:00');

// 2. CONTADOR DE DÍAS, HORAS, MINUTOS Y SEGUNDOS
function actualizarContador() {
    const ahora = new Date();
    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / 1000 / 60) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    const contadorElemento = document.getElementById('days-counter');
    if (contadorElemento) {
        contadorElemento.textContent = `${dias} días, ${horas} horas, ${minutos} min y ${segundos} seg`;
    }
}

setInterval(actualizarContador, 1000);
actualizarContador();

// 3. REPRODUCTOR DE MÚSICA
const playBtn = document.getElementById('play-btn');
const bgMusic = document.getElementById('bg-music');
let reproduciendo = false;

if (playBtn && bgMusic) {
    playBtn.addEventListener('click', () => {
        if (!reproduciendo) {
            bgMusic.play().catch(() => {});
            playBtn.textContent = '⏸️ Pausar música';
            reproduciendo = true;
        } else {
            bgMusic.pause();
            playBtn.textContent = '🎵 Reproducir nuestra canción';
            reproduciendo = false;
        }
    });
}

// 4. CARTA INTERACTIVA
const envelopeFront = document.querySelector('.envelope-front');
const letterContent = document.getElementById('letter-content');
const closeLetterBtn = document.getElementById('close-letter');

if (envelopeFront && letterContent && closeLetterBtn) {
    envelopeFront.addEventListener('click', () => {
        envelopeFront.classList.add('hidden');
        letterContent.classList.remove('hidden');
    });

    closeLetterBtn.addEventListener('click', () => {
        letterContent.classList.add('hidden');
        envelopeFront.classList.remove('hidden');
    });
}

// 5. NOTAS ADHESIVAS / SORPRESAS
function revelarSorpresa(elemento, mensaje) {
    elemento.innerHTML = `<p>${mensaje}</p>`;
    elemento.classList.add('revealed');
}

// 6. REPRODUCTOR DEDICATORIA ESTILO APP
const spotifyTrigger = document.getElementById('spotify-trigger');
const musicAppScreen = document.getElementById('music-app-screen');
const closeMusicAppBtn = document.getElementById('close-music-app');
const dedicationAudio = document.getElementById('dedication-audio');
const appPlayPauseBtn = document.getElementById('app-play-pause');
const songProgress = document.getElementById('song-progress');
const currentTimeEl = document.getElementById('current-time');
const totalDurationEl = document.getElementById('total-duration');

function formatearTiempo(segundos) {
    if (isNaN(segundos)) return '0:00';
    const min = Math.floor(segundos / 60);
    const seg = Math.floor(segundos % 60);
    return `${min}:${seg < 10 ? '0' : ''}${seg}`;
}

if (spotifyTrigger && musicAppScreen && dedicationAudio) {
    // Abrir pantalla del reproductor al tocar el botón de Spotify
    spotifyTrigger.addEventListener('click', () => {
        spotifyTrigger.classList.add('hidden');
        musicAppScreen.classList.remove('hidden');

        // Pausa la música de fondo si estaba sonando
        if (typeof reproduciendo !== 'undefined' && reproduciendo) {
            bgMusic.pause();
            playBtn.textContent = '🎵 Reproducir nuestra canción';
            reproduciendo = false;
        }
    });

    // Cerrar pantalla y volver al ícono
    closeMusicAppBtn.addEventListener('click', () => {
        dedicationAudio.pause();
        appPlayPauseBtn.textContent = '▶️';
        musicAppScreen.classList.add('hidden');
        spotifyTrigger.classList.remove('hidden');
    });

    // Cargar duración total del audio
    dedicationAudio.addEventListener('loadedmetadata', () => {
        totalDurationEl.textContent = formatearTiempo(dedicationAudio.duration);
    });

    // Botón Play / Pausa principal
    appPlayPauseBtn.addEventListener('click', () => {
        if (dedicationAudio.paused) {
            dedicationAudio.play();
            appPlayPauseBtn.textContent = '⏸️';
        } else {
            dedicationAudio.pause();
            appPlayPauseBtn.textContent = '▶️';
        }
    });

    // Actualizar barra de tiempo mientras suena
    dedicationAudio.addEventListener('timeupdate', () => {
        if (dedicationAudio.duration) {
            const porcentaje = (dedicationAudio.currentTime / dedicationAudio.duration) * 100;
            songProgress.value = porcentaje;
            currentTimeEl.textContent = formatearTiempo(dedicationAudio.currentTime);
        }
    });

    // Permitir adelantar o retroceder moviendo la barra
    songProgress.addEventListener('input', () => {
        if (dedicationAudio.duration) {
            dedicationAudio.currentTime = (songProgress.value / 100) * dedicationAudio.duration;
        }
    });

    // Cuando termina la canción, vuelve a mostrar Play
    dedicationAudio.addEventListener('ended', () => {
        appPlayPauseBtn.textContent = '▶️';
        songProgress.value = 0;
        currentTimeEl.textContent = '0:00';
    });
}

// =========================================
// ANIMACIONES AL HACER SCROLL Y LLUVIA DE CORAZONES
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const secciones = document.querySelectorAll('section');
    secciones.forEach((sec) => sec.classList.add('visible'));

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });

        secciones.forEach((sec) => observer.observe(sec));
    }

    function lanzarCorazones(elemento, cantidad = 7) {
        if (!elemento) return;
        const rect = elemento.getBoundingClientRect();
        const simbolos = ['♥', '✦', '✧', '❤'];

        for (let i = 0; i < cantidad; i++) {
            const chip = document.createElement('span');
            chip.className = 'corazon-flotante';
            chip.textContent = simbolos[i % simbolos.length];
            chip.style.left = `${rect.left + Math.random() * rect.width}px`;
            chip.style.top = `${rect.top + rect.height * 0.4 + (Math.random() * 20 - 10)}px`;
            chip.style.color = i % 2 === 0 ? '#DE8B9E' : '#8E9464';
            document.body.appendChild(chip);

            setTimeout(() => chip.remove(), 1450);
        }
    }

    const sobre = document.querySelector('.envelope-front');
    if (sobre) {
        sobre.addEventListener('click', () => lanzarCorazones(sobre, 9));
    }

    document.querySelectorAll('.sticky-note').forEach((nota) => {
        nota.addEventListener('click', () => lanzarCorazones(nota, 6));
    });

    if (spotifyTrigger) {
        spotifyTrigger.addEventListener('click', () => lanzarCorazones(spotifyTrigger, 8));
    }
});

// =========================================
// CONFETI Y ESTRELLAS AL OPRIMIR "TE AMO"
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const teAmoBtn = document.getElementById('te-amo-trigger');
    if (!teAmoBtn) return;

    const coloresConfeti = ['#DE8B9E', '#E8C0C8', '#8E9464', '#5E4D42', '#F5F0DC'];
    const estrellas = ['✦', '✧', '⭐', '✨'];

    teAmoBtn.addEventListener('click', () => {
        const totalPiezas = 65;

        for (let i = 0; i < totalPiezas; i++) {
            const pieza = document.createElement('span');
            pieza.className = 'confetti-piece';

            const esEstrella = i % 3 === 0;
            if (esEstrella) {
                pieza.textContent = estrellas[i % estrellas.length];
                pieza.style.fontSize = `${16 + Math.random() * 14}px`;
                pieza.style.color = coloresConfeti[i % coloresConfeti.length];
            } else {
                pieza.style.width = `${8 + Math.random() * 8}px`;
                pieza.style.height = `${12 + Math.random() * 10}px`;
                pieza.style.backgroundColor = coloresConfeti[i % coloresConfeti.length];
                pieza.style.border = '1px solid rgba(94, 77, 66, 0.35)';
                pieza.style.borderRadius = i % 2 === 0 ? '2px' : '50%';
            }

            pieza.style.left = `${Math.random() * 100}vw`;
            pieza.style.setProperty('--drift', `${(Math.random() - 0.5) * 140}px`);
            pieza.style.setProperty('--rot', `${(Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 540)}deg`);

            const duracion = 2.2 + Math.random() * 1.8;
            const retraso = Math.random() * 0.45;
            pieza.style.animationDuration = `${duracion}s`;
            pieza.style.animationDelay = `${retraso}s`;

            document.body.appendChild(pieza);

            setTimeout(() => pieza.remove(), (duracion + retraso + 0.2) * 1000);
        }
    });
});

// =========================================
// RESPUESTA DEL MINI-QUIZ DIDÁCTICO
// =========================================
function responderQuiz(boton, mensaje) {
    const tarjeta = boton.closest('.quiz-card');
    if (!tarjeta) return;

    tarjeta.querySelectorAll('.quiz-btn').forEach((btn) => btn.classList.remove('selected'));
    boton.classList.add('selected');

    const feedback = tarjeta.querySelector('.quiz-feedback');
    if (feedback) {
        feedback.textContent = mensaje;
    }
}

// =========================================
// JUEGO DE COMPLETAR LAS 7 PALABRAS
// =========================================
(function () {
    const retosPalabras = [
        { id: 'r1', etiqueta: 'Pista 1', pista: '¿En qué mes comenzó nuestra historia?', respuesta: 'MAYO' },
        { id: 'r2', etiqueta: 'Pista 2', pista: 'Si mi color favorito fuera una piedra preciosa, ¿cuál sería?', respuesta: 'ESMERALDA' },
        { id: 'r3', etiqueta: 'Pista 3', pista: '¿Qué flor es una de nuestras favoritas?', respuesta: 'TULIPAN' },
        { id: 'r4', etiqueta: 'Pista 4', pista: '¿Qué canción fue la primera que nos unió?', respuesta: 'NO ME HAGAS CALLAR' },
        { id: 'r5', etiqueta: 'Pista 5', pista: '¿Qué parte de tu rostro podría quedarme mirando durante horas?', respuesta: 'OJOS' },
        { id: 'r6', etiqueta: 'Pista 6', pista: 'Entre perros y gatos, ¿cuáles prefiero?', respuesta: 'GATOS' },
        { id: 'r7', etiqueta: 'Pista 7', pista: 'Tiene cuatro letras, no se puede tocar, pero es lo que siento por ti. ¿Qué es?', respuesta: 'AMOR' }
    ];

    let respuestasMostradas = false;

    function normalizar(texto) {
        return (texto || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toUpperCase()
            .replace(/[^A-Z]/g, '');
    }

    function renderizarJuegoPalabras() {
        const contenedor = document.getElementById('wordgame-list');
        if (!contenedor) return;

        contenedor.innerHTML = '';

        retosPalabras.forEach((reto) => {
            const tarjeta = document.createElement('div');
            tarjeta.className = 'wg-item';
            tarjeta.dataset.retoId = reto.id;

            const cabecera = document.createElement('div');
            cabecera.className = 'wg-item-header';

            const badge = document.createElement('span');
            badge.className = 'wg-tag';
            badge.textContent = `${reto.etiqueta} ♥`;

            const conteo = document.createElement('span');
            conteo.className = 'wg-letters-count';
            conteo.textContent = `${reto.respuesta.length} letras ✦`;

            cabecera.appendChild(badge);
            cabecera.appendChild(conteo);

            const pregunta = document.createElement('p');
            pregunta.className = 'wg-clue';
            pregunta.textContent = reto.pista;

            const filaInput = document.createElement('div');
            filaInput.className = 'wg-input-row';

            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'wg-input';
            input.placeholder = 'Escribe aquí...';
            input.setAttribute('aria-label', reto.pista);

            const feedback = document.createElement('span');
            feedback.className = 'wg-feedback';

            input.addEventListener('input', () => {
                input.classList.remove('correct', 'wrong');
                feedback.textContent = '';
            });

            filaInput.appendChild(input);
            filaInput.appendChild(feedback);

            tarjeta.appendChild(cabecera);
            tarjeta.appendChild(pregunta);
            tarjeta.appendChild(filaInput);

            contenedor.appendChild(tarjeta);
        });
    }

    window.verificarPalabras = function () {
        const status = document.getElementById('wordgame-status');
        let aciertos = 0;

        retosPalabras.forEach((reto) => {
            const tarjeta = document.querySelector(`.wg-item[data-reto-id="${reto.id}"]`);
            if (!tarjeta) return;

            const input = tarjeta.querySelector('.wg-input');
            const feedback = tarjeta.querySelector('.wg-feedback');
            const escrita = normalizar(input.value);
            const esperada = normalizar(reto.respuesta);

            input.classList.remove('correct', 'wrong');

            if (!escrita) {
                feedback.textContent = 'Aún vacío ✧';
            } else if (escrita === esperada) {
                input.classList.add('correct');
                feedback.textContent = '¡Correcto! ♥';
                aciertos++;
            } else {
                input.classList.add('wrong');
                feedback.textContent = 'Casi, inténtalo de nuevo ✦';
            }
        });

        if (!status) return;

        if (aciertos === retosPalabras.length) {
            status.textContent = '¡Felicidades! Completaste las 7 palabras a la perfección ✦ ♥ i love you';
        } else {
            status.textContent = `Acertaste ${aciertos} de ${retosPalabras.length} palabras ✧`;
        }
    };

    window.alternarRespuestasPalabras = function () {
        const status = document.getElementById('wordgame-status');
        respuestasMostradas = !respuestasMostradas;

        retosPalabras.forEach((reto) => {
            const tarjeta = document.querySelector(`.wg-item[data-reto-id="${reto.id}"]`);
            if (!tarjeta) return;

            const input = tarjeta.querySelector('.wg-input');
            const feedback = tarjeta.querySelector('.wg-feedback');
            input.classList.remove('correct', 'wrong');

            if (respuestasMostradas) {
                input.value = reto.respuesta;
                input.classList.add('correct');
                feedback.textContent = 'Respuesta revelada ✨';
            } else {
                input.value = '';
                feedback.textContent = '';
            }
        });

        if (status) {
            status.textContent = respuestasMostradas
                ? 'Respuestas visibles ✨'
                : 'Respuestas ocultas de nuevo, ¡a jugar! ♥';
        }
    };

    document.addEventListener('DOMContentLoaded', renderizarJuegoPalabras);
})();

// =========================================
// ANIMACIONES AL HACER SCROLL Y LLUVIA DE CORAZONES
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const secciones = document.querySelectorAll('section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    secciones.forEach((sec) => observer.observe(sec));

    // Lanza corazones y brillitos alrededor de un elemento
    function lanzarCorazones(elemento, cantidad = 7) {
        if (!elemento) return;
        const rect = elemento.getBoundingClientRect();
        const simbolos = ['♥', '✦', '✧', '❤'];

        for (let i = 0; i < cantidad; i++) {
            const chip = document.createElement('span');
            chip.className = 'corazon-flotante';
            chip.textContent = simbolos[i % simbolos.length];
            chip.style.left = `${rect.left + Math.random() * rect.width}px`;
            chip.style.top = `${rect.top + rect.height * 0.4 + (Math.random() * 20 - 10)}px`;
            chip.style.color = i % 2 === 0 ? '#DE8B9E' : '#8E9464';
            document.body.appendChild(chip);

            setTimeout(() => chip.remove(), 1450);
        }
    }

    // Dispara corazones al abrir el sobre de la carta
    const sobre = document.querySelector('.envelope-front');
    if (sobre) {
        sobre.addEventListener('click', () => lanzarCorazones(sobre, 9));
    }

    // Dispara corazones al tocar cada nota sorpresa
    document.querySelectorAll('.sticky-note').forEach((nota) => {
        nota.addEventListener('click', () => lanzarCorazones(nota, 6));
    });

    // Dispara corazones al abrir el reproductor de "Contigo"
    const triggerSpotify = document.getElementById('spotify-trigger');
    if (triggerSpotify) {
        triggerSpotify.addEventListener('click', () => lanzarCorazones(triggerSpotify, 8));
    }
});

// =========================================
// ANIMACIONES INTERACTIVAS EN TODO EL SCRAPBOOK
// =========================================
(function () {
    const simbolos = ['✦', '✧', '♥', '❤', '✨'];
    const colores = ['#DE8B9E', '#8E9464', '#5E4D42', '#E8C0C8'];

    function crearChispa(x, y, tamano = '1.05rem', duracionMs = 950) {
        const chispa = document.createElement('span');
        chispa.className = 'sparkle-trail';
        chispa.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
        chispa.style.left = `${x}px`;
        chispa.style.top = `${y}px`;
        chispa.style.fontSize = tamano;
        chispa.style.color = colores[Math.floor(Math.random() * colores.length)];
        chispa.style.animationDuration = `${duracionMs}ms`;
        document.body.appendChild(chispa);

        setTimeout(() => chispa.remove(), duracionMs + 50);
    }

    document.addEventListener('DOMContentLoaded', () => {
        // 1. Pequeño estallido de brillitos/corazones al hacer clic en cualquier lado
        document.addEventListener('click', (e) => {
            for (let i = 0; i < 4; i++) {
                const offsetX = (Math.random() - 0.5) * 36;
                const offsetY = (Math.random() - 0.5) * 36;
                crearChispa(e.clientX + offsetX, e.clientY + offsetY, '1.15rem', 1000);
            }
        });

        // 2. Estela ligera al mover el ratón (sin saturar)
        let ultimoPaso = 0;
        document.addEventListener('mousemove', (e) => {
            const ahora = Date.now();
            if (ahora - ultimoPaso < 130) return;
            ultimoPaso = ahora;
            crearChispa(e.clientX, e.clientY, '0.85rem', 750);
        });

        // 3. Animar la tarjeta del reproductor cuando suena la dedicatoria
        const audioDedicatoria = document.querySelector('#music-app audio, audio[src*="dedicatoria"]');
        const tarjetaApp = document.querySelector('.music-app-card');
        if (audioDedicatoria && tarjetaApp) {
            audioDedicatoria.addEventListener('play', () => tarjetaApp.classList.add('playing'));
            audioDedicatoria.addEventListener('pause', () => tarjetaApp.classList.remove('playing'));
            audioDedicatoria.addEventListener('ended', () => tarjetaApp.classList.remove('playing'));
        }

        // 4. Resaltar "Gracias por los 7 meses, amor" al oprimir TE AMO
        const teAmoBtn = document.getElementById('te-amo-trigger');
        const graciasTexto = document.querySelector('.gracias-siete-meses');
        if (teAmoBtn && graciasTexto) {
            teAmoBtn.addEventListener('click', () => {
                graciasTexto.classList.add('celebrando');
                setTimeout(() => graciasTexto.classList.remove('celebrando'), 1600);
            });
        }
    });
})();

// =========================================
// CONSOLA RETRO + CASETE + PREGUNTAS + SFX
// =========================================
(function () {
    const nivelesRetro = [
        {
            nivel: 1,
            nombre: 'Val',
            titulo: '1. Val triste sin su bebé',
            imagen: 'fotos/val-triste.jpg',
            puntos: '+67 PTS',
            mensaje: 'Sin mi bb todo se vuelve troste :( ♥'
        },
        {
            nivel: 2,
            nombre: 'Adrián',
            titulo: '2. Un bebé en la playita',
            imagen: 'fotos/adrian-playita.jpg',
            puntos: '+670 PTS',
            mensaje: 'Mi bb parchado en la playita ✦'
        },
        {
            nivel: 3,
            nombre: 'Val & Adri',
            titulo: '3. Val feliz junto a su bebé',
            imagen: 'fotos/val-y-adri.jpg',
            puntos: '+6700 PTS',
            mensaje: 'Yo enamorada de mi bb luego de 7 meses juntos'
        }
    ];

    // Preguntas:
    // 1) Café frío o caliente -> respuesta correcta: 'left' (frío, lado izquierdo degradado azul)
    // 2) Día o noche -> respuesta correcta: 'right' (día, lado derecho degradado rojo; noche lado izquierdo degradado azul)
    // 3) ¿Cuánto me amas? -> respuesta correcta: 'right' (mucho, lado derecho degradado rojo; poquito lado izquierdo degradado azul)
    const preguntasNiveles = [
        {
            nivelIndex: 0,
            pregunta: '¿PREFIERO EL CAFÉ FRÍO O CALIENTE?',
            iconoIzq: '❄',
            iconoDer: '🔥',
            correcta: 'left'
        },
        {
            nivelIndex: 1,
            pregunta: '¿PREFIERO EL DÍA O LA NOCHE?',
            iconoIzq: '🌙',
            iconoDer: '☀',
            correcta: 'right'
        },
        {
            nivelIndex: 2,
            pregunta: '¿CUÁNTO ME AMAS?',
            iconoIzq: '🤏',
            iconoDer: '💖',
            correcta: 'right'
        }
    ];

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    let audioCtx = null;

    function playRetroTone(freq, endFreq, duration, type = 'square', gainVal = 0.06, delay = 0) {
        if (!AudioCtx) return;
        if (!audioCtx) audioCtx = new AudioCtx();
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

        const now = audioCtx.currentTime + delay;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
        }

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(gainVal, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now);
        osc.stop(now + duration + 0.02);
    }

    function sonidoAcierto() {
        playRetroTone(523.25, null, 0.1, 'square', 0.06, 0);
        playRetroTone(659.25, null, 0.1, 'square', 0.06, 0.08);
        playRetroTone(783.99, null, 0.1, 'square', 0.06, 0.16);
        playRetroTone(1046.5, null, 0.22, 'triangle', 0.08, 0.24);
    }

    function sonidoError() {
        playRetroTone(230, 165, 0.14, 'sawtooth', 0.06, 0);
        playRetroTone(165, 115, 0.18, 'sawtooth', 0.06, 0.11);
    }

    function mostrarPuntosRetroCentro(textoPuntos) {
        const anterior = document.querySelector('.retro-popup-overlay');
        if (anterior) anterior.remove();

        const overlay = document.createElement('div');
        overlay.className = 'retro-popup-overlay';

        const cartel = document.createElement('div');
        cartel.className = 'retro-points-popup';
        cartel.textContent = `✦ ${textoPuntos} ♥`;

        overlay.appendChild(cartel);
        document.body.appendChild(overlay);

        const centroX = window.innerWidth / 2;
        const centroY = window.innerHeight / 2;
        const piezas = ['✦', '✧', '♥', '✨', '▪', '•'];
        const paleta = ['#DE8B9E', '#E8C0C8', '#8E9464', '#F5F0DC', '#5E4D42'];

        for (let i = 0; i < 22; i++) {
            const particula = document.createElement('span');
            particula.className = 'retro-mini-confetti';
            particula.textContent = piezas[Math.floor(Math.random() * piezas.length)];
            particula.style.left = `${centroX}px`;
            particula.style.top = `${centroY}px`;
            particula.style.color = paleta[Math.floor(Math.random() * paleta.length)];
            particula.style.fontSize = `${0.9 + Math.random() * 0.75}rem`;

            const angulo = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.35;
            const distancia = 85 + Math.random() * 130;
            const dx = Math.cos(angulo) * distancia;
            const dy = Math.sin(angulo) * distancia - 20;
            const rot = `${Math.floor((Math.random() - 0.5) * 260)}deg`;

            particula.style.setProperty('--dx', `${dx}px`);
            particula.style.setProperty('--dy', `${dy}px`);
            particula.style.setProperty('--rot', rot);

            document.body.appendChild(particula);
            setTimeout(() => particula.remove(), 1400);
        }

        setTimeout(() => overlay.remove(), 1600);
    }

    document.addEventListener('DOMContentLoaded', () => {
        const etapaCasete = document.getElementById('cassette-stage');
        const botonCasete = document.getElementById('cassette-trigger');
        const pantallaCarga = document.getElementById('retro-loading-screen');
        const barraCargaFill = document.getElementById('retro-loading-bar-fill');
        const pantallaPortada = document.getElementById('retro-title-screen');
        const botonEmpezar = document.getElementById('retro-start-btn');

        const pantallaPregunta = document.getElementById('retro-question-screen');
        const qStep = document.getElementById('retro-q-step');
        const qTarget = document.getElementById('retro-q-target');
        const qText = document.getElementById('retro-question-text');
        const leftIcon = document.getElementById('retro-left-icon');
        const rightIcon = document.getElementById('retro-right-icon');
        const hTrack = document.getElementById('retro-h-track');
        const hKnob = document.getElementById('retro-h-knob');
        const errorX = document.getElementById('retro-error-x');

        const cuerpoConsola = document.getElementById('retro-console-body');
        const botones = Array.from(document.querySelectorAll('.retro-lvl-btn'));
        const botonSiguienteReto = document.getElementById('retro-next-challenge-btn');

        if (!botones.length) return;

        const indicadorNivel = document.getElementById('retro-level-indicator');
        const marcadorPuntos = document.getElementById('retro-score');
        const contadorDesbloqueados = document.getElementById('retro-unlocked-count');
        const pantalla = document.getElementById('retro-screen');
        const imgRetro = document.getElementById('retro-img');
        const etiquetaChar = document.getElementById('retro-char-name');
        const tituloNivel = document.getElementById('retro-level-title');
        const mensajeNivel = document.getElementById('retro-level-msg');
        const bannerCompleto = document.getElementById('retro-complete-banner');

        const desbloqueados = new Set();
        let retoActualIdx = 0;
        let valorBarra = 0; // -100 (izquierda) a +100 (derecha), 0 centro
        let arrastrando = false;
        let bloqueadoEvaluacion = false;

        function ocultarTodoMenos(elementoMostrar) {
            [etapaCasete, pantallaCarga, pantallaPortada, pantallaPregunta, cuerpoConsola].forEach((el) => {
                if (el) el.classList.toggle('hidden', el !== elementoMostrar);
            });
        }

        function ponerPuntoEnValor(val) {
            valorBarra = Math.max(-100, Math.min(100, val));
            const porcentaje = ((valorBarra + 100) / 200) * 100;
            if (hKnob) hKnob.style.left = `${porcentaje}%`;
            if (hTrack) hTrack.setAttribute('aria-valuenow', String(Math.round(valorBarra)));
        }

        function actualizarContadorDesbloqueados() {
            if (contadorDesbloqueados) {
                contadorDesbloqueados.textContent = `★ ${desbloqueados.size}/${nivelesRetro.length}`;
            }
            if (desbloqueados.size === nivelesRetro.length) {
                if (bannerCompleto) bannerCompleto.classList.remove('hidden');
                if (botonSiguienteReto) botonSiguienteReto.classList.add('hidden');
            } else if (botonSiguienteReto) {
                botonSiguienteReto.classList.remove('hidden');
            }
        }

        function mostrarNivel(indice, conEfecto = true) {
            const dato = nivelesRetro[indice];
            if (!dato) return;

            desbloqueados.add(indice);
            ocultarTodoMenos(cuerpoConsola);
            cuerpoConsola.classList.add('aparecer-consola');

            botones.forEach((btn, idx) => {
                btn.classList.toggle('active', idx === indice);
                btn.classList.toggle('unlocked', desbloqueados.has(idx));
                btn.disabled = !desbloqueados.has(idx);
            });

            if (indicadorNivel) indicadorNivel.textContent = `NIVEL ${dato.nivel} / ${nivelesRetro.length}`;
            if (marcadorPuntos) marcadorPuntos.textContent = `♥ ${dato.puntos}`;
            if (etiquetaChar) etiquetaChar.textContent = dato.nombre;
            if (tituloNivel) tituloNivel.textContent = dato.titulo;
            if (mensajeNivel) mensajeNivel.textContent = dato.mensaje;

            if (imgRetro) {
                imgRetro.src = dato.imagen;
                imgRetro.alt = dato.titulo;
            }

            if (pantalla) {
                pantalla.classList.remove('flash');
                void pantalla.offsetWidth;
                pantalla.classList.add('flash');
            }

            if (conEfecto) {
                mostrarPuntosRetroCentro(dato.puntos);
            }

            actualizarContadorDesbloqueados();
        }

        function abrirReto(indiceReto) {
            retoActualIdx = indiceReto;
            bloqueadoEvaluacion = false;
            const reto = preguntasNiveles[retoActualIdx];
            if (!reto) return;

            ocultarTodoMenos(pantallaPregunta);
            if (errorX) errorX.classList.add('hidden');
            if (qStep) qStep.textContent = `RETO ${retoActualIdx + 1} / ${preguntasNiveles.length}`;
            if (qTarget) qTarget.textContent = `PARA NIVEL ${reto.nivelIndex + 1}`;
            if (qText) qText.textContent = reto.pregunta;
            if (leftIcon) leftIcon.textContent = reto.iconoIzq;
            if (rightIcon) rightIcon.textContent = reto.iconoDer;

            ponerPuntoEnValor(0);
        }

        function evaluarRespuestaBarra() {
            if (bloqueadoEvaluacion) return;
            const reto = preguntasNiveles[retoActualIdx];
            if (!reto) return;

            // Solo evalúa si llegó a alguno de los extremos
            if (Math.abs(valorBarra) < 75) {
                ponerPuntoEnValor(0);
                return;
            }

            const elegida = valorBarra < 0 ? 'left' : 'right';

            if (elegida === reto.correcta) {
                bloqueadoEvaluacion = true;
                sonidoAcierto();
                mostrarNivel(reto.nivelIndex, true);
            } else {
                bloqueadoEvaluacion = true;
                sonidoError();
                if (errorX) {
                    errorX.classList.remove('hidden');
                    errorX.classList.remove('retro-error-x');
                    void errorX.offsetWidth;
                    errorX.classList.add('retro-error-x');
                }
                setTimeout(() => {
                    ponerPuntoEnValor(0);
                    bloqueadoEvaluacion = false;
                }, 480);
            }
        }

        function actualizarDesdePuntero(clientX) {
            if (!hTrack) return;
            const rect = hTrack.getBoundingClientRect();
            const rel = (clientX - rect.left) / rect.width;
            const val = rel * 200 - 100;
            ponerPuntoEnValor(val);
        }

        if (hTrack) {
            hTrack.addEventListener('pointerdown', (e) => {
                if (bloqueadoEvaluacion) return;
                arrastrando = true;
                hTrack.setPointerCapture(e.pointerId);
                if (errorX) errorX.classList.add('hidden');
                actualizarDesdePuntero(e.clientX);
            });

            hTrack.addEventListener('pointermove', (e) => {
                if (!arrastrando || bloqueadoEvaluacion) return;
                actualizarDesdePuntero(e.clientX);
            });

            const finalizarArrastre = (e) => {
                if (!arrastrando) return;
                arrastrando = false;
                if (hTrack.hasPointerCapture(e.pointerId)) {
                    hTrack.releasePointerCapture(e.pointerId);
                }
                evaluarRespuestaBarra();
            };

            hTrack.addEventListener('pointerup', finalizarArrastre);
            hTrack.addEventListener('pointercancel', finalizarArrastre);
        }

        if (botonCasete) {
            botonCasete.addEventListener('click', () => {
                playRetroTone(320, 640, 0.14, 'square', 0.06, 0);
                ocultarTodoMenos(pantallaCarga);
                if (barraCargaFill) barraCargaFill.style.width = '0%';

                let progreso = 0;
                const intervalo = setInterval(() => {
                    progreso += 20;
                    if (barraCargaFill) barraCargaFill.style.width = `${Math.min(100, progreso)}%`;
                    if (progreso >= 100) {
                        clearInterval(intervalo);
                        setTimeout(() => {
                            ocultarTodoMenos(pantallaPortada);
                        }, 220);
                    }
                }, 140);
            });
        }

        if (botonEmpezar) {
            botonEmpezar.addEventListener('click', () => {
                playRetroTone(523.25, 783.99, 0.12, 'square', 0.06, 0);
                abrirReto(0);
            });
        }

        if (botonSiguienteReto) {
            botonSiguienteReto.addEventListener('click', () => {
                const siguienteIdx = desbloqueados.size;
                if (siguienteIdx < preguntasNiveles.length) {
                    playRetroTone(440, 587.33, 0.1, 'square', 0.05, 0);
                    abrirReto(siguienteIdx);
                }
            });
        }

        botones.forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.dataset.level);
                if (desbloqueados.has(idx)) {
                    playRetroTone(587.33, 783.99, 0.09, 'square', 0.05, 0);
                    mostrarNivel(idx, true);
                }
            });
        });

        actualizarContadorDesbloqueados();
    });
})();

// =========================================
// MOTOR DE SONIDOS RETRO Y APP EN TODA LA WEB
// =========================================
(function () {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    let ctx = null;
    let sfxActivado = true;

    function obtenerContexto() {
        if (!sfxActivado || !AudioCtx) return null;
        if (!ctx) {
            ctx = new AudioCtx();
        }
        if (ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }
        return ctx;
    }

    function tocarTono({
        frecuencia = 440,
        frecuenciaFin = null,
        duracion = 0.09,
        tipo = 'sine',
        volumen = 0.08,
        retraso = 0
    }) {
        const audio = obtenerContexto();
        if (!audio) return;

        const ahora = audio.currentTime + retraso;
        const osc = audio.createOscillator();
        const ganancia = audio.createGain();

        osc.type = tipo;
        osc.frequency.setValueAtTime(frecuencia, ahora);
        if (frecuenciaFin !== null) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, frecuenciaFin), ahora + duracion);
        }

        ganancia.gain.setValueAtTime(0.0001, ahora);
        ganancia.gain.linearRampToValueAtTime(volumen, ahora + 0.012);
        ganancia.gain.exponentialRampToValueAtTime(0.0001, ahora + duracion);

        osc.connect(ganancia);
        ganancia.connect(audio.destination);

        osc.start(ahora);
        osc.stop(ahora + duracion + 0.02);
    }

    const SFX = {
        // Sonido tipo abrir app / modal / tarjeta / carta
        abrirApp() {
            tocarTono({ frecuencia: 420, frecuenciaFin: 660, duracion: 0.11, tipo: 'triangle', volumen: 0.09 });
            tocarTono({ frecuencia: 660, frecuenciaFin: 880, duracion: 0.13, tipo: 'sine', volumen: 0.08, retraso: 0.06 });
        },

        // Sonido tipo cerrar ventana / tarjeta / nota
        cerrarApp() {
            tocarTono({ frecuencia: 580, frecuenciaFin: 340, duracion: 0.1, tipo: 'triangle', volumen: 0.08 });
            tocarTono({ frecuencia: 340, frecuenciaFin: 240, duracion: 0.11, tipo: 'sine', volumen: 0.07, retraso: 0.05 });
        },

        // Sonido de videojuego al pulsar casete o teclas/niveles retro
        retroTecla(paso = 0) {
            const notas = [523.25, 659.25, 783.99, 1046.5];
            const base = notas[paso % notas.length];
            tocarTono({ frecuencia: base, frecuenciaFin: base * 1.18, duracion: 0.08, tipo: 'square', volumen: 0.055 });
            tocarTono({ frecuencia: base * 1.25, duracion: 0.09, tipo: 'square', volumen: 0.045, retraso: 0.055 });
        },

        // Sonido de casete insertado / cargando partida
        caseteInsertar() {
            tocarTono({ frecuencia: 260, frecuenciaFin: 520, duracion: 0.1, tipo: 'square', volumen: 0.055, retraso: 0 });
            tocarTono({ frecuencia: 520, frecuenciaFin: 784, duracion: 0.12, tipo: 'square', volumen: 0.055, retraso: 0.08 });
            tocarTono({ frecuencia: 1046.5, duracion: 0.16, tipo: 'triangle', volumen: 0.075, retraso: 0.16 });
        },

        // Acorde de respuesta correcta / logro
        correcto() {
            tocarTono({ frecuencia: 523.25, duracion: 0.11, tipo: 'triangle', volumen: 0.09, retraso: 0 });
            tocarTono({ frecuencia: 659.25, duracion: 0.11, tipo: 'triangle', volumen: 0.09, retraso: 0.08 });
            tocarTono({ frecuencia: 783.99, duracion: 0.11, tipo: 'triangle', volumen: 0.09, retraso: 0.16 });
            tocarTono({ frecuencia: 1046.5, duracion: 0.24, tipo: 'sine', volumen: 0.1, retraso: 0.24 });
        },

        // Sonido suave de error / intento fallido
        error() {
            tocarTono({ frecuencia: 240, frecuenciaFin: 185, duracion: 0.13, tipo: 'sawtooth', volumen: 0.05, retraso: 0 });
            tocarTono({ frecuencia: 185, frecuenciaFin: 145, duracion: 0.16, tipo: 'sawtooth', volumen: 0.05, retraso: 0.1 });
        },

        // Clic suave general para botones, fotos, línea de tiempo y reproductor
        clicSuave() {
            tocarTono({ frecuencia: 540, frecuenciaFin: 620, duracion: 0.065, tipo: 'sine', volumen: 0.065 });
        },

        // Celebración final para TE AMO
        teAmo() {
            const acordes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
            acordes.forEach((freq, i) => {
                tocarTono({
                    frecuencia: freq,
                    frecuenciaFin: freq * 1.03,
                    duracion: 0.22,
                    tipo: 'triangle',
                    volumen: 0.085,
                    retraso: i * 0.075
                });
            });
        }
    };

    window.ScrapbookSFX = SFX;

    function crearBotonMute() {
        if (document.getElementById('sfx-toggle-btn')) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'sfx-toggle-btn';
        btn.className = 'sfx-toggle-btn';
        btn.textContent = '🔊 SFX ON';
        btn.setAttribute('aria-label', 'Activar o silenciar efectos de sonido');

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            sfxActivado = !sfxActivado;
            btn.classList.toggle('muted', !sfxActivado);
            btn.textContent = sfxActivado ? '🔊 SFX ON' : '🔇 SFX OFF';
            if (sfxActivado) {
                SFX.abrirApp();
            }
        });

        document.body.appendChild(btn);
    }

    function conectarEventosGlobales() {
        document.addEventListener('click', (e) => {
            const objetivo = e.target;
            if (!(objetivo instanceof Element)) return;

            // Botón final TE AMO
            if (objetivo.closest('#te-amo-trigger, .te-amo-btn')) {
                SFX.teAmo();
                return;
            }

            // Casete pixel art
            if (objetivo.closest('#cassette-trigger, .cassette-btn')) {
                SFX.caseteInsertar();
                return;
            }

            // Teclas / botones de nivel del juego retro
            const btnNivel = objetivo.closest('.retro-lvl-btn, [data-level]');
            if (btnNivel) {
                const idx = Number(btnNivel.dataset.level || 0);
                SFX.retroTecla(idx);
                return;
            }

            // Botones de cerrar o elementos con clase/texto de cerrar
            const esCerrar =
                objetivo.closest('.close-btn, .btn-close, [data-close], [aria-label*="cerrar" i], [aria-label*="close" i]') ||
                /^(cerrar|x|×)$/i.test((objetivo.textContent || '').trim());

            if (esCerrar) {
                SFX.cerrarApp();
                return;
            }

            // Carta, notas sorpresa, tarjetas, polaroids o línea de tiempo
            if (objetivo.closest('.envelope-front, .sticky-note, .polaroid, .timeline-item, .card, .tarjeta, .foto-card')) {
                SFX.abrirApp();
                return;
            }

            // Reproductor de música
            if (objetivo.closest('#play-btn, .main-play-btn, .music-app-card button, #music-app button')) {
                SFX.clicSuave();
                return;
            }

            // Cualquier botón interactivo general
            if (objetivo.closest('button, [role="button"], .btn')) {
                SFX.clicSuave();
            }
        });

        // Detectar cambios en inputs del juego de palabras o quiz
        document.addEventListener('input', (e) => {
            const input = e.target;
            if (!(input instanceof HTMLInputElement)) return;
            if (input.closest('.word-game, .wg-item, .section-word-game, .quiz-box, #quiz-inicio')) {
                tocarTono({ frecuencia: 480, frecuenciaFin: 560, duracion: 0.045, tipo: 'triangle', volumen: 0.04 });
            }
        });

        // Observar clases "correct", "wrong", "solved" o mensajes de acierto/error en quiz y palabras
        const observador = new MutationObserver((mutaciones) => {
            for (const mut of mutaciones) {
                if (mut.type === 'attributes' && mut.attributeName === 'class') {
                    const el = mut.target;
                    if (!(el instanceof Element)) continue;
                    if (el.classList.contains('correct') || el.classList.contains('acierto') || el.classList.contains('solved')) {
                        SFX.correcto();
                    } else if (el.classList.contains('wrong') || el.classList.contains('error') || el.classList.contains('incorrect')) {
                        SFX.error();
                    }
                }
            }
        });

        observador.observe(document.body, {
            attributes: true,
            attributeFilter: ['class'],
            subtree: true
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        crearBotonMute();
        conectarEventosGlobales();
    });
})();