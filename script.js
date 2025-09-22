// Criminal Investigation Website - Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize the application
    initializeApp();
    
    function initializeApp() {
        setupVideoPlayer();
        setupEvidenceInteractions();
        setupNavigationEffects();
        setupCrimeSceneEffects();
        console.log('Criminal Investigation System Initialized');
    }
    
    // Video Player Functionality
    function setupVideoPlayer() {
        const videoContainer = document.querySelector('.video-container');
        const iframe = document.querySelector('.video-container iframe');
        
        if (videoContainer && iframe) {
            // Add loading indicator
            const loadingIndicator = document.createElement('div');
            loadingIndicator.innerHTML = '⏳ Cargando evidencia...';
            loadingIndicator.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                color: white;
                font-size: 16px;
                background: rgba(0,0,0,0.8);
                padding: 10px 20px;
                border-radius: 25px;
                z-index: 10;
                pointer-events: none;
            `;
            videoContainer.appendChild(loadingIndicator);
            
            // Remove loading indicator when iframe loads
            iframe.addEventListener('load', function() {
                if (loadingIndicator.parentNode) {
                    loadingIndicator.parentNode.removeChild(loadingIndicator);
                }
                
                // Add loaded effect
                videoContainer.style.boxShadow = '0 15px 35px rgba(59, 130, 246, 0.3)';
                setTimeout(() => {
                    videoContainer.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)';
                }, 2000);
            });
            
            // Add hover effect for video container
            videoContainer.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.02)';
                this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
            });
            
            videoContainer.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)';
            });
        }
    }
    
    // Evidence Item Interactions
    function setupEvidenceInteractions() {
        const evidenceItems = document.querySelectorAll('.evidence-item');
        
        evidenceItems.forEach((item, index) => {
            // Add click interaction
            item.addEventListener('click', function() {
                showEvidenceDetails(item, index);
            });
            
            // Add hover effects
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) scale(1.02)';
                this.style.zIndex = '10';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.zIndex = '1';
            });
        });
    }
    
    // Show evidence details modal
    function showEvidenceDetails(item, index) {
        const evidenceData = [
            {
                title: "Fotografía del Sospechoso",
                details: "Imagen capturada en la escena del crimen #734. El sospechoso fue visto cerca del área aproximadamente a las 23:30 horas.",
                evidence: "Cámara de seguridad del edificio adyacente"
            },
            {
                title: "Cronología del Crimen",
                details: "Secuencia de eventos documentados la noche del 15 de octubre de 2023. Llamada anónima reportó disparos a las 23:45.",
                evidence: "Registro telefónico y reporte policial"
            },
            {
                title: "Testimonio Clave",
                details: "Entrevista con testigo presencial que se encontraba en el Muelle 12. Proporciona información crucial sobre los eventos.",
                evidence: "Grabación de cámara de vigilancia"
            },
            {
                title: "Cobertura Mediática",
                details: "Artículo del Daily Chronicle sobre el misterioso caso. La prensa local ha seguido de cerca la investigación.",
                evidence: "Archivo periodístico"
            },
            {
                title: "Perfil del Sospechoso",
                details: "John 'El Silencioso' Doe, principal sospechoso. Tenía deudas pendientes con la víctima y su coartada es débil.",
                evidence: "Expediente criminal y entrevista"
            }
        ];
        
        const data = evidenceData[index];
        if (data) {
            showModal(data);
        }
    }
    
    // Modal functionality
    function showModal(data) {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'evidence-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${data.title}</h2>
                    <span class="close-modal">&times;</span>
                </div>
                <div class="modal-body">
                    <p><strong>Detalles:</strong> ${data.details}</p>
                    <p><strong>Fuente:</strong> ${data.evidence}</p>
                    <div class="evidence-status">
                        <span class="status-badge">EVIDENCIA VERIFICADA</span>
                    </div>
                </div>
            </div>
        `;
        
        // Add modal styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        `;
        
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.cssText = `
            background: white;
            padding: 30px;
            border-radius: 15px;
            max-width: 500px;
            width: 90%;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            animation: slideIn 0.3s ease;
        `;
        
        const modalHeader = modal.querySelector('.modal-header');
        modalHeader.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            border-bottom: 2px solid #e5e7eb;
            padding-bottom: 15px;
        `;
        
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.style.cssText = `
            font-size: 28px;
            cursor: pointer;
            color: #6b7280;
            transition: color 0.3s ease;
        `;
        
        const statusBadge = modal.querySelector('.status-badge');
        statusBadge.style.cssText = `
            background: #10b981;
            color: white;
            padding: 8px 15px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            margin-top: 15px;
            display: inline-block;
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }
    
    // Navigation Effects
    function setupNavigationEffects() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remove active class from all links
                navLinks.forEach(l => l.classList.remove('active'));
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Show notification
                showNotification(`Navegando a: ${this.textContent}`);
            });
        });
        
        // Notification icon effect
        const notificationIcon = document.querySelector('.notification-icon');
        if (notificationIcon) {
            notificationIcon.addEventListener('click', function() {
                showNotification('No hay nuevas notificaciones');
                this.style.animation = 'pulse 0.5s ease';
                setTimeout(() => {
                    this.style.animation = '';
                }, 500);
            });
        }
    }
    
    // Crime Scene Effects
    function setupCrimeSceneEffects() {
        const crimeTapes = document.querySelectorAll('.crime-tape');
        
        crimeTapes.forEach(tape => {
            // Add flickering effect
            setInterval(() => {
                tape.style.opacity = Math.random() > 0.1 ? '1' : '0.8';
            }, 2000);
        });
        
        // Add evidence board entrance animation
        const evidenceBoard = document.querySelector('.evidence-board');
        if (evidenceBoard) {
            setTimeout(() => {
                evidenceBoard.style.animation = 'boardEntrance 1s ease forwards';
            }, 500);
        }
    }
    
    // Notification system
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #1f2937;
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
            z-index: 1001;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // Add custom CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideIn {
            from { transform: translateY(-50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
        
        @keyframes slideOutRight {
            to { transform: translateX(100%); opacity: 0; }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        
        @keyframes boardEntrance {
            from { transform: rotateX(-10deg); opacity: 0.8; }
            to { transform: rotateX(0); opacity: 1; }
        }
        
        .nav-link.active {
            color: #3b82f6 !important;
            font-weight: 600;
        }
    `;
    document.head.appendChild(style);
    
    // Easter egg: Konami code
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.keyCode);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            showNotification('🕵️ Modo Detective Activado - ¡Caso resuelto!');
            document.body.style.filter = 'sepia(0.3)';
            setTimeout(() => {
                document.body.style.filter = '';
            }, 3000);
        }
    });
});

// Additional utility functions
function formatDate(date) {
    return new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}

function generateCaseId() {
    return 'CASE-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Console welcome message
console.log(`
🔍 SISTEMA DE INVESTIGACIÓN CRIMINAL
====================================
Caso: El Estrangulador de Tacuba
Estado: Investigación Activa
Desarrollado para: Space-NL

Comandos disponibles:
- Haz clic en cualquier evidencia para ver detalles
- Usa el código Konami para activar el modo detective
- Navega por las secciones usando el menú superior
====================================
`);
