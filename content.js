// GSC Horizontal Line Pro - Version 2.0
console.log('🚀 GSC Ligne Horizontale Pro chargée');

class GSCHorizontalLine {
    constructor() {
        this.horizontalLine = null;
        this.valueDisplay = null;
        this.chartContainer = null;
        this.isEnabled = true;
        this.lastMouseY = 0;
        this.chartData = null;
        this.init();
    }

    init() {
        this.createUI();
        this.findChart();
        this.setupEventListeners();
        this.observePageChanges();
        console.log('✅ Extension initialisée');
    }

    createUI() {
        // Ligne horizontale
        this.horizontalLine = document.createElement('div');
        this.horizontalLine.id = 'gsc-horizontal-line-pro';
        this.horizontalLine.style.cssText = `
            position: fixed;
            height: 2px;
            background: linear-gradient(90deg, transparent 0%, #ff4444 20%, #ff4444 80%, transparent 100%);
            pointer-events: none;
            display: none;
            z-index: 999999;
            box-shadow: 0 0 8px rgba(255, 68, 68, 0.6);
            transition: all 0.1s ease-out;
        `;

        // Affichage des valeurs
        this.valueDisplay = document.createElement('div');
        this.valueDisplay.id = 'gsc-value-display-pro';
        this.valueDisplay.style.cssText = `
            position: fixed;
            background: rgba(32, 33, 36, 0.95);
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            font-size: 13px;
            pointer-events: none;
            display: none;
            z-index: 999999;
            border: 1px solid #5f6368;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            font-family: 'Google Sans', Roboto, sans-serif;
            min-width: 200px;
            backdrop-filter: blur(8px);
        `;

        document.body.appendChild(this.horizontalLine);
        document.body.appendChild(this.valueDisplay);
    }

    findChart() {
        // Sélecteurs mis à jour pour GSC 2024/2025
        const selectors = [
            // Canvas principal (GSC utilise souvent des canvas)
            'canvas[width][height]',
            // SVG pour les graphiques
            'svg[viewBox]',
            'svg g path[d*="M"]', // Chemins SVG de graphiques
            // Conteneurs de graphiques
            '[data-chart]',
            '[role="img"][aria-label*="chart" i]',
            '[role="img"][aria-label*="graph" i]',
            // Classes possibles
            '.chart-container',
            '.performance-chart',
            '[class*="chart" i]',
            '[class*="graph" i]'
        ];

        for (const selector of selectors) {
            const elements = document.querySelectorAll(selector);
            for (const element of elements) {
                if (this.isValidChart(element)) {
                    this.chartContainer = element;
                    console.log(`📊 Graphique trouvé: ${selector}`, element);
                    return element;
                }
            }
        }

        // Recherche plus agressive
        this.findChartByContext();
        return this.chartContainer;
    }

    findChartByContext() {
        // Chercher dans le contexte de la page Performance
        const performanceElements = document.querySelectorAll('[data-chart], [role="main"] canvas, [role="main"] svg');
        
        for (const element of performanceElements) {
            const rect = element.getBoundingClientRect();
            if (rect.width > 400 && rect.height > 150) {
                // Vérifier si c'est dans une section de performance
                const parent = element.closest('[role="main"], .performance, [class*="performance"]');
                if (parent) {
                    this.chartContainer = element;
                    console.log('📊 Graphique trouvé par contexte', element);
                    return element;
                }
            }
        }

        // Dernier recours: chercher les éléments de grande taille
        const allElements = document.querySelectorAll('*');
        for (const element of allElements) {
            const rect = element.getBoundingClientRect();
            if (rect.width > 500 && rect.height > 200 && rect.height < 600) {
                const tagName = element.tagName.toLowerCase();
                if (tagName === 'canvas' || tagName === 'svg' || element.querySelector('canvas, svg')) {
                    this.chartContainer = element;
                    console.log('📊 Graphique trouvé par taille', element);
                    return element;
                }
            }
        }
    }

    isValidChart(element) {
        const rect = element.getBoundingClientRect();
        
        // Vérifier la taille minimale
        if (rect.width < 300 || rect.height < 100) return false;
        
        // Vérifier que c'est visible
        if (rect.width === 0 || rect.height === 0) return false;
        
        // Vérifier le contexte
        const text = element.textContent || element.getAttribute('aria-label') || '';
        const isInPerformanceContext = text.toLowerCase().includes('performance') || 
                                     text.toLowerCase().includes('chart') ||
                                     element.closest('[data-testid*="performance"]') ||
                                     element.closest('[data-testid*="chart"]');
        
        return isInPerformanceContext || rect.width > 500;
    }

    setupEventListeners() {
        // Mouvement de souris global
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        
        // Quitter la zone
        document.addEventListener('mouseleave', () => this.hideElements());
        
        // Raccourci clavier (H pour toggle, F pour figer la tooltip)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'h' || e.key === 'H') {
                if (!e.target.matches('input, textarea, [contenteditable]')) {
                    this.toggle();
                    e.preventDefault();
                }
            }
            if (e.key === 'f' || e.key === 'F') {
                if (!e.target.matches('input, textarea, [contenteditable]')) {
                    this.freezeTooltipForInspection();
                    e.preventDefault();
                }
            }
        });

        // Redimensionnement
        window.addEventListener('resize', () => {
            setTimeout(() => this.findChart(), 500);
        });
    }

    handleMouseMove(e) {
        if (!this.isEnabled) return;
        
        // Re-chercher le graphique si nécessaire
        if (!this.chartContainer || !document.contains(this.chartContainer)) {
            this.findChart();
        }
        
        if (!this.chartContainer) return;

        const rect = this.chartContainer.getBoundingClientRect();
        
        // Vérifier si on survole le graphique
        if (e.clientX >= rect.left && e.clientX <= rect.right &&
            e.clientY >= rect.top && e.clientY <= rect.bottom) {
            
            this.showHorizontalLine(e, rect);
        } else {
            this.hideElements();
        }
    }

    showHorizontalLine(e, rect) {
        const relativeY = e.clientY - rect.top;
        const percentage = Math.max(0, Math.min(100, 100 - (relativeY / rect.height) * 100));
        
        // Configurer la ligne horizontale
        this.horizontalLine.style.display = 'block';
        this.horizontalLine.style.top = `${e.clientY}px`;
        this.horizontalLine.style.left = `${rect.left}px`;
        this.horizontalLine.style.width = `${rect.width}px`;
        
        // Déterminer le niveau (haut/bas)
        const isHigh = percentage > 50;
        const level = percentage > 75 ? 'très haut' : 
                     percentage > 50 ? 'haut' : 
                     percentage > 25 ? 'bas' : 'très bas';
        
        // Couleur adaptative - Plus neutre et mieux contrastée
        const color = '#2196F3'; // Bleu neutre pour la ligne horizontale
        const levelColor = percentage > 75 ? '#4CAF50' : 
                          percentage > 50 ? '#2196F3' : 
                          percentage > 25 ? '#FF9800' : '#F44336';
        
        this.horizontalLine.style.background = 
            `linear-gradient(90deg, transparent 0%, ${color} 20%, ${color} 80%, transparent 100%)`;
        this.horizontalLine.style.boxShadow = `0 0 8px ${color}66`;
        
        // Mettre à jour l'affichage
        this.updateValueDisplay(e, percentage, level, levelColor);
    }

    updateValueDisplay(e, percentage, level, color) {
        const emoji = percentage > 75 ? '🚀' : 
                     percentage > 50 ? '📈' : 
                     percentage > 25 ? '📊' : '📉';
        
        this.valueDisplay.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 20px;">${emoji}</span>
                <div>
                    <div style="font-weight: 600; font-size: 15px; color: ${color};">
                        Niveau: ${percentage.toFixed(1)}%
                    </div>
                    <div style="font-size: 12px; opacity: 0.9; margin-top: 2px;">
                        Position ${level}
                    </div>
                    <div style="font-size: 11px; opacity: 0.7; margin-top: 4px;">
                        💡 Points au même niveau visibles
                    </div>
                </div>
            </div>
        `;
        
        // Positionner l'affichage
        const displayX = Math.min(e.clientX + 20, window.innerWidth - 250);
        const displayY = Math.max(e.clientY - 60, 10);
        
        this.valueDisplay.style.left = `${displayX}px`;
        this.valueDisplay.style.top = `${displayY}px`;
        this.valueDisplay.style.display = 'block';
        this.valueDisplay.style.borderColor = color;
    }

    hideElements() {
        if (this.horizontalLine) this.horizontalLine.style.display = 'none';
        if (this.valueDisplay) this.valueDisplay.style.display = 'none';
    }

    toggle() {
        this.isEnabled = !this.isEnabled;
        if (!this.isEnabled) {
            this.hideElements();
        }
        
        // Notification
        this.showNotification(
            this.isEnabled ? '🟢 Ligne horizontale activée' : '🔴 Ligne horizontale désactivée'
        );
        
        console.log(this.isEnabled ? '🟢 Extension activée' : '🔴 Extension désactivée');
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(32, 33, 36, 0.95);
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 1000000;
            font-family: 'Google Sans', Roboto, sans-serif;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            backdrop-filter: blur(8px);
            border: 1px solid #5f6368;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(20px)';
            notification.style.transition = 'all 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    freezeTooltipForInspection() {
        // Figer la tooltip GSC pour permettre l'inspection
        this.showNotification('🔍 Tooltip figée pendant 10 secondes - Inspectez maintenant !');
        
        // Désactiver temporairement les événements mousemove
        const originalHandler = this.handleMouseMove.bind(this);
        document.removeEventListener('mousemove', originalHandler);
        
        // Chercher et marquer la tooltip existante
        const tooltip = this.findCurrentTooltip();
        if (tooltip) {
            tooltip.style.border = '3px solid #ff0000';
            tooltip.style.zIndex = '999999';
            console.log('📍 Tooltip GSC trouvée et marquée:', tooltip);
            console.log('📋 HTML de la tooltip:', tooltip.outerHTML);
            console.log('📋 Classes:', tooltip.className);
            console.log('📋 Attributs:', [...tooltip.attributes].map(a => `${a.name}="${a.value}"`));
        } else {
            console.log('❌ Aucune tooltip trouvée');
        }
        
        // Restaurer après 10 secondes
        setTimeout(() => {
            document.addEventListener('mousemove', originalHandler);
            if (tooltip) {
                tooltip.style.border = '';
                tooltip.style.zIndex = '';
            }
            this.showNotification('✅ Tooltip libérée - Plugin réactivé');
        }, 10000);
    }

    findCurrentTooltip() {
        // Chercher toutes les divs visibles avec des données GSC
        const allDivs = document.querySelectorAll('div');
        
        for (const div of allDivs) {
            const text = div.textContent || '';
            const style = window.getComputedStyle(div);
            
            // Vérifier si ça contient des données GSC typiques
            const hasGSCKeywords = text.includes('Clics') || 
                                  text.includes('Impressions') || 
                                  text.includes('Position') ||
                                  text.includes('CTR') ||
                                  /\d{1,2}\s+(janv|févr|mars|avr|mai|juin|juil|août|sept|oct|nov|déc)/i.test(text);
            
            const isVisible = style.display !== 'none' && 
                             style.visibility !== 'hidden' &&
                             div.offsetWidth > 50 && 
                             div.offsetHeight > 30;
            
            const isPositioned = style.position === 'absolute' || 
                               style.position === 'fixed';
            
            if (hasGSCKeywords && isVisible && isPositioned && !div.id.includes('gsc-')) {
                return div;
            }
        }
        
        return null;
    }
        // Observer pour les changements de page (SPA)
        let lastUrl = location.href;
        
        const observer = new MutationObserver(() => {
            const url = location.href;
            if (url !== lastUrl) {
                lastUrl = url;
                console.log('📍 Changement de page détecté');
                this.chartContainer = null;
                setTimeout(() => this.findChart(), 1000);
            }
            
            // Re-chercher le graphique si le DOM change significativement
            if (!this.chartContainer || !document.contains(this.chartContainer)) {
                setTimeout(() => this.findChart(), 500);
            }
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: false
        });
    }
}

// Initialisation avec délai pour s'assurer que GSC est chargé
function initExtension() {
    // Vérifier qu'on est bien sur GSC
    if (!window.location.href.includes('search.google.com/search-console')) {
        console.log('❌ Pas sur Google Search Console');
        return;
    }
    
    // Attendre que la page soit bien chargée
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => new GSCHorizontalLine(), 2000);
        });
    } else {
        setTimeout(() => new GSCHorizontalLine(), 2000);
    }
}

// Lancement
initExtension();

// Message de bienvenue
console.log(`
🎯 GSC Ligne Horizontale Pro v2.0
📋 Fonctionnalités:
   • Ligne horizontale bleue neutre sur les graphiques GSC
   • Comparaison visuelle des niveaux
   • Raccourci: 'H' pour activer/désactiver
   • Raccourci: 'F' pour figer la tooltip et l'inspecter
   • Détection automatique des graphiques
   
💡 Survolez un graphique dans l'onglet Performance pour commencer !
🔍 Appuyez sur 'F' au-dessus d'un graphique pour figer la tooltip GSC !
`);