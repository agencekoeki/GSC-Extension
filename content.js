// GSC Horizontal Line Extension - Version 2.0
console.log('🚀 Extension GSC Ligne Horizontale chargée');

let horizontalLine = null;
let valueDisplay = null;
let chartContainer = null;
let isInitialized = false;

// Fonction pour créer la ligne horizontale
function createHorizontalLine() {
    if (horizontalLine) return;
    
    horizontalLine = document.createElement('div');
    horizontalLine.id = 'gsc-horizontal-line';
    horizontalLine.style.cssText = `
        position: fixed;
        width: 100%;
        height: 2px;
        background: linear-gradient(90deg, transparent, #ff4444, #ff4444, #ff4444, transparent);
        pointer-events: none;
        display: none;
        z-index: 999999;
        box-shadow: 0 0 10px rgba(255, 68, 68, 0.5);
        left: 0;
    `;
    
    // Indicateur de valeur
    valueDisplay = document.createElement('div');
    valueDisplay.id = 'gsc-value-display';
    valueDisplay.style.cssText = `
        position: fixed;
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 10px 15px;
        border-radius: 8px;
        font-size: 13px;
        pointer-events: none;
        display: none;
        z-index: 999999;
        border: 2px solid #ff4444;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
        font-family: 'Google Sans', Roboto, sans-serif;
        min-width: 180px;
    `;
    
    document.body.appendChild(horizontalLine);
    document.body.appendChild(valueDisplay);
    
    console.log('✅ Éléments UI créés');
}

// Fonction pour trouver le conteneur du graphique
function findChartContainer() {
    // Sélecteurs mis à jour pour GSC actuel
    const selectors = [
        // Canvas (nouveau GSC utilise canvas)
        'canvas',
        // SVG (ancien format)
        'svg[role="img"]',
        'svg[aria-label*="Chart"]',
        // Conteneurs possibles
        '[role="img"]',
        '.performance-chart',
        '[class*="chart"]',
        '[class*="graph"]'
    ];
    
    for (let selector of selectors) {
        const elements = document.querySelectorAll(selector);
        for (let element of elements) {
            // Vérifier si c'est dans la zone de performance
            if (element.offsetWidth > 300 && element.offsetHeight > 100) {
                const parent = element.closest('[class*="performance"], [class*="chart"], main');
                if (parent) {
                    console.log(`📊 Graphique trouvé: ${selector}`, element);
                    return element;
                }
            }
        }
    }
    
    console.log('❌ Aucun graphique trouvé');
    return null;
}

// Fonction pour calculer la position relative
function getRelativePosition(mouseY, element) {
    const rect = element.getBoundingClientRect();
    const relativeY = mouseY - rect.top;
    const percentage = Math.max(0, Math.min(100, 100 - (relativeY / rect.height) * 100));
    return { relativeY, percentage, rect };
}

// Fonction pour gérer le mouvement de la souris
function handleMouseMove(e) {
    if (!chartContainer) {
        chartContainer = findChartContainer();
        if (!chartContainer) return;
    }
    
    const { relativeY, percentage, rect } = getRelativePosition(e.clientY, chartContainer);
    
    // Vérifier si on est dans la zone du graphique
    if (relativeY >= 0 && relativeY <= rect.height) {
        // Afficher et positionner la ligne
        horizontalLine.style.display = 'block';
        horizontalLine.style.top = `${e.clientY}px`;
        horizontalLine.style.width = `${rect.width}px`;
        horizontalLine.style.left = `${rect.left}px`;
        
        // Déterminer si on est au-dessus ou en-dessous de 50%
        const isHigh = percentage > 50;
        
        // Mettre à jour l'affichage
        valueDisplay.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 18px;">${isHigh ? '📈' : '📉'}</span>
                <div>
                    <div style="font-weight: bold; font-size: 14px;">
                        ${percentage.toFixed(1)}%
                    </div>
                    <div style="font-size: 11px; opacity: 0.8; margin-top: 2px;">
                        ${isHigh ? 'Zone haute' : 'Zone basse'}
                    </div>
                </div>
            </div>
        `;
        
        // Positionner l'affichage
        const displayX = Math.min(e.clientX + 15, window.innerWidth - 200);
        const displayY = Math.max(e.clientY - 50, 10);
        
        valueDisplay.style.left = `${displayX}px`;
        valueDisplay.style.top = `${displayY}px`;
        valueDisplay.style.display = 'block';
        
        // Changer la couleur selon la position
        horizontalLine.style.background = isHigh 
            ? 'linear-gradient(90deg, transparent, #4CAF50, #4CAF50, #4CAF50, transparent)'
            : 'linear-gradient(90deg, transparent, #ff4444, #ff4444, #ff4444, transparent)';
        
        valueDisplay.style.borderColor = isHigh ? '#4CAF50' : '#ff4444';
    } else {
        hideElements();
    }
}

// Fonction pour masquer les éléments
function hideElements() {
    if (horizontalLine) horizontalLine.style.display = 'none';
    if (valueDisplay) valueDisplay.style.display = 'none';
}

// Fonction d'initialisation avec retry
function initializeExtension() {
    if (isInitialized) return;
    
    console.log('🔄 Initialisation de l\'extension...');
    
    // Créer les éléments UI
    createHorizontalLine();
    
    // Chercher le graphique
    chartContainer = findChartContainer();
    
    if (chartContainer) {
        console.log('✅ Extension initialisée avec succès');
        isInitialized = true;
        
        // Ajouter les listeners
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', hideElements);
        
        // Réinitialiser si la page change
        const observer = new MutationObserver(() => {
            const newChart = findChartContainer();
            if (newChart && newChart !== chartContainer) {
                console.log('📊 Nouveau graphique détecté');
                chartContainer = newChart;
            }
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    } else {
        console.log('⏳ Graphique non trouvé, nouvelle tentative dans 2 secondes...');
        setTimeout(initializeExtension, 2000);
    }
}

// Fonction pour détecter le changement de page (SPA)
function detectPageChange() {
    let lastUrl = location.href;
    new MutationObserver(() => {
        const url = location.href;
        if (url !== lastUrl) {
            lastUrl = url;
            console.log('📍 Changement de page détecté');
            chartContainer = null;
            isInitialized = false;
            setTimeout(initializeExtension, 1000);
        }
    }).observe(document, {subtree: true, childList: true});
}

// Lancement de l'extension
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initializeExtension, 1500);
        detectPageChange();
    });
} else {
    setTimeout(initializeExtension, 1500);
    detectPageChange();
}

// Ajouter un raccourci clavier pour activer/désactiver (touche H)
document.addEventListener('keydown', (e) => {
    if (e.key === 'h' || e.key === 'H') {
        if (horizontalLine) {
            const isVisible = horizontalLine.style.display !== 'none';
            if (isVisible) {
                hideElements();
                console.log('🔴 Ligne horizontale désactivée');
            } else {
                console.log('🟢 Ligne horizontale activée');
            }
        }
    }
});

console.log('💡 Astuce: Appuyez sur "H" pour activer/désactiver la ligne');