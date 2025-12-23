// ==================== CONFIGURACIÓN INICIAL ====================
document.addEventListener('DOMContentLoaded', () => {
    inicializarContador();
    inicializarMusica();
    inicializarScroll();
    inicializarAnimaciones();
    inicializarEventos();
});

/// ==================== PANTALLA DE DESEMPACAR REGALO 🎁 ====================

function inicializarRegalo() {
    console.log('Inicializando pantalla de regalo...');
    
    const pantallaRegalo = document.getElementById('pantalla-regalo');
    const botonAbrir = document.getElementById('boton-abrir');
    const cajaRegalo = document.querySelector('.caja-regalo');
    const audioCampanas = document.getElementById('audio-campanas');

    if (!pantallaRegalo || !botonAbrir || !cajaRegalo) {
        console.error('Elementos del regalo no encontrados');
        return;
    }

    let yaAbierto = false;

    // Función para abrir el regalo
    function abrirRegalo() {
        if (yaAbierto) {
            console.log('El regalo ya está abierto');
            return;
        }
        
        yaAbierto = true;
        console.log('Abriendo regalo...');

        // Abrir caja
        cajaRegalo.classList.add('abierta');
        botonAbrir.disabled = true;
        botonAbrir.style.pointerEvents = 'none';
        
        // Reproducir sonido
        if (audioCampanas) {
            audioCampanas.currentTime = 0;
            audioCampanas.play().catch(error => {
                console.log('No se pudo reproducir audio:', error);
            });
        }

        // Crear confeti navideño - SIN LAG
        crearConfetiNavidadOptimizado();

        // Ocultar pantalla después de animación
        setTimeout(() => {
            console.log('Ocultando pantalla de regalo...');
            pantallaRegalo.classList.add('ocultar');
            
            setTimeout(() => {
                pantallaRegalo.style.display = 'none';
                pantallaRegalo.style.pointerEvents = 'none';
                console.log('Pantalla de regalo oculta');
            }, 800);
        }, 2500);
    }

    // Click en el botón - OPTIMIZADO
    botonAbrir.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        console.log('Click en botón abrir');
        abrirRegalo();
    }, { passive: false, capture: true });

    // Click en la caja directamente
    cajaRegalo.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        console.log('Click en caja');
        abrirRegalo();
    }, { passive: false, capture: true });

    // Click en la pantalla - NO abre si no haces clic directo
    pantallaRegalo.addEventListener('click', function(e) {
        if (! yaAbierto && e.target !== botonAbrir && ! botonAbrir.contains(e. target)) {
            e.stopPropagation();
        }
    }, { passive: true });

    console.log('✅ Pantalla de regalo lista - Espera tu clic para abrir');
}

// Detectar si es móvil
function esMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Aplicar clase si es móvil
if (esMobile()) {
    const pantallaRegalo = document.getElementById('pantalla-regalo');
    if (pantallaRegalo) {
        pantallaRegalo. classList.add('mobile-view');
    }
}

// Confeti navideño OPTIMIZADO - SIN LAG
function crearConfetiNavidadOptimizado() {
    console.log('Creando confeti navideño optimizado...');
    
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 999;
    `;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window. innerHeight;

    const particulas = [];
    const emojis = ['🎄', '❄️', '🎅', '⭐', '🔔', '💝'];
    const maxParticulas = 60; // Reducido para mejor rendimiento

    // Crear partículas navideñas
    for (let i = 0; i < maxParticulas; i++) {
        particulas.push({
            x: Math.random() * canvas.width,
            y: -50,
            vx: (Math.random() - 0.5) * 6,
            vy: Math.random() * 4 + 3,
            size: Math.random() * 8 + 4,
            emoji: emojis[Math.floor(Math.random() * emojis.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.1
        });
    }

    let animationFrameId;
    let frameCount = 0;

    function animar() {
        frameCount++;
        
        // Limpiar canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Renderizar partículas
        for (let i = particulas.length - 1; i >= 0; i--) {
            const p = particulas[i];
            
            p.x += p.vx;
            p.y += p. vy;
            p.rotation += p.rotationSpeed;
            p. vy += 0.15; // Gravedad

            // Dibujar emoji
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.font = `${p.size * 2}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(p.emoji, 0, 0);
            ctx.restore();

            // Eliminar si sale de pantalla
            if (p.y > canvas.height) {
                particulas.splice(i, 1);
            }
        }

        if (particulas.length > 0) {
            animationFrameId = requestAnimationFrame(animar);
        } else {
            cancelAnimationFrame(animationFrameId);
            canvas.remove();
            console.log('Confeti terminado');
        }
    }

    animar();
}

// Redimensionar canvas cuando cambia el tamaño de ventana
window.addEventListener('resize', () => {
    const canvases = document.querySelectorAll('canvas[style*="z-index: 999"]');
    canvases.forEach(canvas => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
});

// ⭐ LLAMAR FUNCIÓN AL CARGAR - ESPERAR A QUE EL DOM ESTÉ LISTO
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('DOM listo, inicializando regalo...');
        setTimeout(() => {
            inicializarRegalo();
        }, 100);
    });
} else {
    console.log('DOM ya está listo, inicializando regalo...');
    inicializarRegalo();
}

// ==================== CONTADOR DE DÍAS JUNTOS ====================
function inicializarContador() {
    // CAMBIA ESTA FECHA A LA FECHA EN QUE EMPEZARON JUNTOS
    const fechaInicio = new Date('2025-10-08'); // Formato: YYYY-MM-DD
    
    function actualizarContador() {
        const hoy = new Date();
        
        // Calcular diferencia
        let anos = hoy.getFullYear() - fechaInicio.getFullYear();
        let meses = hoy.getMonth() - fechaInicio.getMonth();
        let dias = hoy.getDate() - fechaInicio.getDate();
        
        // Ajustar si los días son negativos
        if (dias < 0) {
            meses--;
            const mesAnterior = new Date(hoy.getFullYear(), hoy.getMonth(), 0);
            dias += mesAnterior.getDate();
        }
        
        // Ajustar si los meses son negativos
        if (meses < 0) {
            anos--;
            meses += 12;
        }
        
        // Actualizar el HTML
        const diasElement = document.getElementById('dias');
        const mesesElement = document.getElementById('meses');
        const anosElement = document.getElementById('anos');
        
        if (diasElement) diasElement.textContent = dias;
        if (mesesElement) mesesElement.textContent = meses;
        if (anosElement) anosElement.textContent = anos;
        
        // Mostrar la fecha formateada
        const opciones = { year: 'numeric', month:  'long', day: 'numeric' };
        const fechaFormato = fechaInicio. toLocaleDateString('es-ES', opciones);
        const fechaElement = document.getElementById('fechaInicio');
        if (fechaElement) {
            fechaElement.textContent = `Comenzamos: ${fechaFormato}`;
        }
    }
    
    // Ejecutar cuando carga la página
    actualizarContador();
    
    // Actualizar cada día a las 00:00
    setInterval(actualizarContador, 1000 * 60 * 60 * 24);
}

// ==================== CONTROL DE SPOTIFY ====================
function inicializarMusica() {
    const spotifyBtn = document.querySelector('.spotify-btn');
    
    if (spotifyBtn) {
        spotifyBtn.addEventListener('click', (e) => {
            // Agregar efecto ripple
            agregarEfectoRipple(e, spotifyBtn);
        });
    }
}

// Efecto ripple en el botón
function agregarEfectoRipple(e, elemento) {
    const rect = elemento.getBoundingClientRect();
    const x = e.clientX - rect. left;
    const y = e.clientY - rect.top;
    
    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '20px';
    ripple. style.height = '20px';
    ripple.style.backgroundColor = 'rgba(255,255,255,0.5)';
    ripple.style.borderRadius = '50%';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'ripple 0.6s ease-out';
    
    elemento.style.position = 'relative';
    elemento.style.overflow = 'hidden';
    elemento.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// ==================== SCROLL SUAVE Y NAVEGACIÓN ====================
function inicializarScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==================== ANIMACIONES AL SCROLL ====================
function inicializarAnimaciones() {
    const observerOptions = {
        threshold:  0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target. classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar elementos con animaciones
    document.querySelectorAll('.fade-in, .contador-box, .razon-card, .timeline-content').forEach(el => {
        observer.observe(el);
    });
}

// ==================== EVENTOS Y EFECTOS ADICIONALES ====================
function inicializarEventos() {
    // Efecto parallax suave en el hero
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrollY = window.scrollY;
            hero.style.transform = `translateY(${scrollY * 0.5}px)`;
        }
    });
    
    // Efecto de brillo en cards al pasar el mouse
    document.querySelectorAll('.contador-box, .razon-card, .timeline-content').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', x + 'px');
            card.style.setProperty('--mouse-y', y + 'px');
        });
    });
    
    // Detectar si es dispositivo móvil
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (! isMobile) {
        // Solo agregar efectos adicionales en desktop
        agregarEfectosDesktop();
    }
}

// ==================== EFECTOS ESPECIALES DESKTOP ====================
function agregarEfectosDesktop() {
    // Efecto de resplandor en los números del contador
    const contadores = document.querySelectorAll('.contador-numero');
    contadores.forEach(contador => {
        contador.addEventListener('mouseenter', () => {
            contador.style.textShadow = '0 0 20px rgba(212, 165, 165, 0.5)';
        });
        contador.addEventListener('mouseleave', () => {
            contador.style. textShadow = 'none';
        });
    });
}

// ==================== FUNCIONES AUXILIARES ====================

// Mostrar notificación personalizada
function mostrarNotificacion(mensaje, tipo = 'info') {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${tipo === 'exito' ? '#1DB954' : '#d4a5a5'};
        color: white;
        border-radius: 10px;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    notif.textContent = mensaje;
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// Obtener parámetros de URL
function obtenerParametroURL(parametro) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(parametro);
}

// Log de errores mejorado
window.addEventListener('error', (event) => {
    console.error('Error detectado:', event.error);
    // Aquí puedes enviar el error a un servidor si lo deseas
});

// ==================== ANIMACIONES CSS EN JAVASCRIPT ====================
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        from {
            width: 20px;
            height: 20px;
            opacity: 1;
        }
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform:  translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== MAPA SIMBÓLICO ====================
function inicializarMapa() {
    // PERSONALIZA ESTOS DATOS
    const datos = {
        miCiudad: {
            nombre: 'San Pedro Sula',           // CAMBIAR
            emoji: '🏙️'                    // CAMBIAR EMOJI
        },
        suCiudad: {
            nombre: 'La Jigua Copán',           // CAMBIAR
            emoji:  '🏠'                    // CAMBIAR EMOJI
        },
        distanciaKm: 125,                  // CAMBIAR (distancia en km)
        
    };
    
    // Actualizar ciudades
    const ciudad1Nombre = document.querySelector('.ciudad-1 .ciudad-label');
    const ciudad2Nombre = document.querySelector('.ciudad-2 .ciudad-label');
    
    if (ciudad1Nombre) ciudad1Nombre.textContent = `[${datos.miCiudad. nombre}]`;
    if (ciudad2Nombre) ciudad2Nombre.textContent = `[${datos.suCiudad.nombre}]`;
    
    // Actualizar distancia
    const distanciaElement = document.getElementById('distanciaKm');
    if (distanciaElement) distanciaElement.textContent = datos.distanciaKm;
    ;
}

// Llamar función al cargar
document.addEventListener('DOMContentLoaded', () => {
    inicializarMapa();
});

// ==================== AUDIO CON MI VOZ ====================
function inicializarAudio() {
    const audioBtn = document.getElementById('audioBtn');
    const audioPlayer = document.getElementById('audioPlayer2');
    const audioVisualizer = document.querySelector('.audio-visualizer');
    const duracionElement = document.getElementById('duracion');
    
    if (!audioBtn || !audioPlayer) {
        console.error('Elementos de audio no encontrados');
        return;
    }

    let isPlaying = false;

    // Verificar que el audio está cargado
    audioPlayer.addEventListener('canplay', () => {
        console.log('Audio cargado correctamente');
    });

    audioPlayer.addEventListener('error', (e) => {
        console.error('Error al cargar el audio:', e);
        mostrarNotificacion('No se pudo cargar el audio.  Verifica que el archivo exista. ', 'error');
        audioBtn.disabled = true;
    });

    // Cargar metadata para obtener duración
    audioPlayer.addEventListener('loadedmetadata', () => {
        const duracion = Math.floor(audioPlayer.duration);
        const minutos = Math.floor(duracion / 60);
        const segundos = duracion % 60;
        duracionElement.textContent = `${minutos}:${segundos. toString().padStart(2, '0')}`;
        console.log('Duración del audio:', duracionElement.textContent);
    });

    // Actualizar estado cuando empieza a reproducir
    audioPlayer.addEventListener('play', () => {
        isPlaying = true;
        audioBtn.classList.add('playing');
        audioVisualizer.classList. add('active');
        audioBtn.innerHTML = '<span class="audio-icon">⏸️</span><span class="audio-text">Pausar</span>';
        console.log('Audio reproduciéndose');
    });

    // Actualizar estado cuando se pausa
    audioPlayer.addEventListener('pause', () => {
        isPlaying = false;
        audioBtn.classList.remove('playing');
        audioVisualizer. classList.remove('active');
        audioBtn.innerHTML = '<span class="audio-icon">🎤</span><span class="audio-text">Reproducir Mi Voz</span>';
        console. log('Audio pausado');
    });

    // Cuando termina el audio
    audioPlayer.addEventListener('ended', () => {
        isPlaying = false;
        audioBtn.classList.remove('playing');
        audioVisualizer.classList.remove('active');
        audioBtn.innerHTML = '<span class="audio-icon">🎤</span><span class="audio-text">Reproducir Mi Voz</span>';
        audioPlayer.currentTime = 0; // Reiniciar al inicio
        console.log('Audio terminado');
    });

    // Click en el botón - SOLUCIÓN ROBUSTA
    audioBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        e.preventDefault();
        
        try {
            if (! audioPlayer. src && !audioPlayer.querySelector('source')) {
                console.error('No hay archivo de audio configurado');
                mostrarNotificacion('No hay archivo de audio', 'error');
                return;
            }

            if (audioPlayer.paused || audioPlayer.ended) {
                console.log('Intentando reproducir.. .');
                const playPromise = audioPlayer.play();
                
                if (playPromise !== undefined) {
                    playPromise
                        .then(() => {
                            console.log('Audio reproduciéndose exitosamente');
                        })
                        .catch(error => {
                            console.error('Error al reproducir:',error);
                            mostrarNotificacion('No se pudo reproducir el audio', 'error');
                        });
                }
            } else {
                console. log('Pausando audio...');
                audioPlayer. pause();
            }
        } catch (error) {
            console.error('Error en el controlador de click:',error);
            mostrarNotificacion('Error al controlar el audio', 'error');
        }
    });

    console.log('Audio inicializado correctamente');
}

// Llamar función al cargar
document. addEventListener('DOMContentLoaded', () => {
    // Esperar un poco para asegurar que los elementos estén listos
    setTimeout(() => {
        inicializarAudio();
    }, 500);
});

// Llamar función al cargar
document.addEventListener('DOMContentLoaded', () => {
    inicializarAudio();
});
// Llamar función al cargar
document.addEventListener('DOMContentLoaded', () => {
    inicializarAudio();
});

// ==================== FINAL ÉPICO CON CONFETI ==================== 

function inicializarFinalEpico() {
    const finalSection = document.getElementById('final');
    const botonVolver = document.getElementById('volverAlInicio');
    const canvas = document.getElementById('confetti');
    
    if (!finalSection || !botonVolver || !canvas) return;

    // Detectar cuando se llega a la sección final
    const observerFinal = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Cuando se ve el final, activar confeti
                setTimeout(() => {
                    crearConfeti(canvas);
                }, 1000);
                observerFinal.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observerFinal.observe(finalSection);

    // Click en botón de volver
    botonVolver.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Confeti en la parte superior también
        setTimeout(() => {
            crearConfeti(canvas);
        }, 500);
    });
}

// Función para crear confeti
function crearConfeti(canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas. height = window.innerHeight;

    const particulas = [];
    const colores = ['#d4a5a5', '#f8d7da', '#c49494', '#f5e6e0', '#e8b4b4'];

    // Crear partículas de confeti
    for (let i = 0; i < 50; i++) {
        particulas.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            vx: (Math.random() - 0.5) * 8,
            vy: Math.random() * 5 + 3,
            size: Math.random() * 5 + 2,
            color: colores[Math.floor(Math.random() * colores.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.1
        });
    }

    function animar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particulas.forEach((p, index) => {
            // Actualizar posición
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.rotationSpeed;
            p. vy += 0.1; // Gravedad

            // Dibujar
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();

            // Eliminar si sale de pantalla
            if (p.y > canvas.height) {
                particulas.splice(index, 1);
            }
        });

        if (particulas.length > 0) {
            requestAnimationFrame(animar);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    animar();
}

// Redimensionar canvas cuando cambia el tamaño de ventana
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confetti');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});

// Llamar función al cargar
document.addEventListener('DOMContentLoaded', () => {
    inicializarFinalEpico();
});

// ==================== CONSOLE PERSONALIZADO ====================
console.log('%c✨ Página de amor cargada correctamente ✨', 'color: #d4a5a5; font-size: 16px; font-weight: bold;');
console.log('%c💕 Hecha con todo el corazón', 'color: #f8d7da; font-size: 14px;');