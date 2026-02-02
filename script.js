/**
 * Theme Switcher - VinylVibe
 * Sistema de cambio de tema dinámico con persistencia en localStorage
 */

// Constantes para los temas
const THEMES = {
    LIGHT: 'light',
    DARK: 'dark'
};

const STORAGE_KEY = 'vinylvibe-theme';

// Referencias a elementos del DOM
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');

/**
 * Obtiene el tema actual desde localStorage o retorna el tema por defecto
 * @returns {string} El tema actual ('light' o 'dark')
 */
function getCurrentTheme() {
    return localStorage.getItem(STORAGE_KEY) || THEMES.LIGHT;
}

/**
 * Aplica el tema al documento
 * @param {string} theme - El tema a aplicar ('light' o 'dark')
 */
function applyTheme(theme) {
    if (theme === THEMES.DARK) {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️'; // Icono de sol en modo oscuro
    } else {
        document.documentElement.removeAttribute('data-theme');
        themeIcon.textContent = '🌙'; // Icono de luna en modo claro
    }

    // Guardar preferencia en localStorage
    localStorage.setItem(STORAGE_KEY, theme);

    // Log para desarrollo (puedes comentar en producción)
    console.log(`Tema aplicado: ${theme}`);
}

/**
 * Alterna entre tema claro y oscuro
 */
function toggleTheme() {
    const currentTheme = getCurrentTheme();
    const newTheme = currentTheme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;

    applyTheme(newTheme);

    // Animación del botón
    themeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        themeToggle.style.transform = 'rotate(0deg)';
    }, 300);
}

/**
 * Inicializa el sistema de temas
 */
function initThemeSystem() {
    // Aplicar el tema guardado al cargar la página
    const savedTheme = getCurrentTheme();
    applyTheme(savedTheme);

    // Agregar evento al botón de cambio de tema
    themeToggle.addEventListener('click', toggleTheme);

    // Detectar preferencia del sistema (opcional)
    if (!localStorage.getItem(STORAGE_KEY)) {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            applyTheme(THEMES.DARK);
        }
    }

    console.log('Sistema de temas inicializado correctamente');
}

// Prevenir FOUC (Flash of Unstyled Content)
// Ejecutar inmediatamente antes de que el DOM esté completamente cargado
(function () {
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (savedTheme === THEMES.DARK) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
})();

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemeSystem);
} else {
    initThemeSystem();
}

// Prevenir el envío del formulario (es solo demo)
document.querySelector('.search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Formulario de demostración - Funcionalidad de búsqueda no implementada');
});