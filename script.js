// ===================================
// NAVIGATION & SCROLL TRACKING
// ===================================

// Update progress bar on scroll
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById('progressBar').style.width = scrolled + '%';
    
    // Update active nav link
    updateActiveNav();
});

function updateActiveNav() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ===================================
// KUBERNETES ARCHITECTURE DIAGRAM
// ===================================

function drawK8sArchitecture() {
    const svg = document.getElementById('k8s-architecture');
    if (!svg) return;
    
    const ns = 'http://www.w3.org/2000/svg';
    
    // Clear existing content
    svg.innerHTML = '';
    
    // AWS Managed Control Plane
    const controlPlane = document.createElementNS(ns, 'g');
    
    // Control plane background
    const cpBg = document.createElementNS(ns, 'rect');
    cpBg.setAttribute('x', '50');
    cpBg.setAttribute('y', '50');
    cpBg.setAttribute('width', '700');
    cpBg.setAttribute('height', '180');
    cpBg.setAttribute('fill', 'rgba(255, 153, 0, 0.1)');
    cpBg.setAttribute('stroke', '#ff9900');
    cpBg.setAttribute('stroke-width', '2');
    cpBg.setAttribute('rx', '15');
    controlPlane.appendChild(cpBg);
    
    // Title
    const cpTitle = document.createElementNS(ns, 'text');
    cpTitle.setAttribute('x', '400');
    cpTitle.setAttribute('y', '80');
    cpTitle.setAttribute('text-anchor', 'middle');
    cpTitle.setAttribute('fill', '#ff9900');
    cpTitle.setAttribute('font-size', '18');
    cpTitle.setAttribute('font-weight', 'bold');
    cpTitle.textContent = '☁️ AWS Managed Control Plane';
    controlPlane.appendChild(cpTitle);
    
    // Components
    const components = [
        { name: 'kube-apiserver', x: 100, y: 130 },
        { name: 'etcd', x: 270, y: 130 },
        { name: 'kube-scheduler', x: 410, y: 130 },
        { name: 'controller-manager', x: 580, y: 130 }
    ];
    
    components.forEach(comp => {
        const box = document.createElementNS(ns, 'rect');
        box.setAttribute('x', comp.x);
        box.setAttribute('y', comp.y);
        box.setAttribute('width', '140');
        box.setAttribute('height', '70');
        box.setAttribute('fill', 'rgba(255, 153, 0, 0.2)');
        box.setAttribute('stroke', '#ff9900');
        box.setAttribute('stroke-width', '2');
        box.setAttribute('rx', '8');
        box.classList.add('component-box');
        controlPlane.appendChild(box);
        
        const text = document.createElementNS(ns, 'text');
        text.setAttribute('x', comp.x + 70);
        text.setAttribute('y', comp.y + 40);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('fill', '#ffffff');
        text.setAttribute('font-size', '13');
        text.setAttribute('font-family', 'JetBrains Mono, monospace');
        text.textContent = comp.name;
        controlPlane.appendChild(text);
    });
    
    svg.appendChild(controlPlane);
    
    // User Managed Data Plane
    const dataPlane = document.createElementNS(ns, 'g');
    
    // Data plane background
    const dpBg = document.createElementNS(ns, 'rect');
    dpBg.setAttribute('x', '50');
    dpBg.setAttribute('y', '280');
    dpBg.setAttribute('width', '700');
    dpBg.setAttribute('height', '280');
    dpBg.setAttribute('fill', 'rgba(0, 212, 255, 0.1)');
    dpBg.setAttribute('stroke', '#00d4ff');
    dpBg.setAttribute('stroke-width', '2');
    dpBg.setAttribute('rx', '15');
    dataPlane.appendChild(dpBg);
    
    const dpTitle = document.createElementNS(ns, 'text');
    dpTitle.setAttribute('x', '400');
    dpTitle.setAttribute('y', '310');
    dpTitle.setAttribute('text-anchor', 'middle');
    dpTitle.setAttribute('fill', '#00d4ff');
    dpTitle.setAttribute('font-size', '18');
    dpTitle.setAttribute('font-weight', 'bold');
    dpTitle.textContent = '🖥️ User Managed Data Plane (Worker Nodes)';
    dataPlane.appendChild(dpTitle);
    
    // Worker nodes
    for (let i = 0; i < 3; i++) {
        const nodeX = 100 + i * 220;
        const nodeY = 340;
        
        const nodeBox = document.createElementNS(ns, 'rect');
        nodeBox.setAttribute('x', nodeX);
        nodeBox.setAttribute('y', nodeY);
        nodeBox.setAttribute('width', '180');
        nodeBox.setAttribute('height', '190');
        nodeBox.setAttribute('fill', 'rgba(0, 212, 255, 0.1)');
        nodeBox.setAttribute('stroke', '#00d4ff');
        nodeBox.setAttribute('stroke-width', '2');
        nodeBox.setAttribute('rx', '10');
        dataPlane.appendChild(nodeBox);
        
        const nodeTitle = document.createElementNS(ns, 'text');
        nodeTitle.setAttribute('x', nodeX + 90);
        nodeTitle.setAttribute('y', nodeY + 25);
        nodeTitle.setAttribute('text-anchor', 'middle');
        nodeTitle.setAttribute('fill', '#00d4ff');
        nodeTitle.setAttribute('font-size', '14');
        nodeTitle.setAttribute('font-weight', 'bold');
        nodeTitle.textContent = `Node ${i + 1}`;
        dataPlane.appendChild(nodeTitle);
        
        // Node components
        const nodeComps = ['kubelet', 'kube-proxy', 'containerd'];
        nodeComps.forEach((nc, idx) => {
            const compY = nodeY + 50 + idx * 45;
            
            const compBox = document.createElementNS(ns, 'rect');
            compBox.setAttribute('x', nodeX + 15);
            compBox.setAttribute('y', compY);
            compBox.setAttribute('width', '150');
            compBox.setAttribute('height', '35');
            compBox.setAttribute('fill', 'rgba(0, 212, 255, 0.2)');
            compBox.setAttribute('stroke', '#00d4ff');
            compBox.setAttribute('stroke-width', '1');
            compBox.setAttribute('rx', '5');
            dataPlane.appendChild(compBox);
            
            const compText = document.createElementNS(ns, 'text');
            compText.setAttribute('x', nodeX + 90);
            compText.setAttribute('y', compY + 22);
            compText.setAttribute('text-anchor', 'middle');
            compText.setAttribute('fill', '#ffffff');
            compText.setAttribute('font-size', '12');
            compText.setAttribute('font-family', 'JetBrains Mono, monospace');
            compText.textContent = nc;
            dataPlane.appendChild(compText);
        });
    }
    
    svg.appendChild(dataPlane);
    
    // Connection arrows
    const arrow = document.createElementNS(ns, 'line');
    arrow.setAttribute('x1', '400');
    arrow.setAttribute('y1', '230');
    arrow.setAttribute('x2', '400');
    arrow.setAttribute('y2', '280');
    arrow.setAttribute('stroke', '#00d4ff');
    arrow.setAttribute('stroke-width', '3');
    arrow.setAttribute('marker-end', 'url(#arrowhead)');
    svg.appendChild(arrow);
    
    // Arrowhead marker
    const defs = document.createElementNS(ns, 'defs');
    const marker = document.createElementNS(ns, 'marker');
    marker.setAttribute('id', 'arrowhead');
    marker.setAttribute('markerWidth', '10');
    marker.setAttribute('markerHeight', '10');
    marker.setAttribute('refX', '9');
    marker.setAttribute('refY', '3');
    marker.setAttribute('orient', 'auto');
    const polygon = document.createElementNS(ns, 'polygon');
    polygon.setAttribute('points', '0 0, 10 3, 0 6');
    polygon.setAttribute('fill', '#00d4ff');
    marker.appendChild(polygon);
    defs.appendChild(marker);
    svg.appendChild(defs);
}

// ===================================
// KUSTOMIZE FLOW DIAGRAM
// ===================================

function drawKustomizeFlow() {
    const svg = document.getElementById('kustomize-flow');
    if (!svg) return;
    
    const ns = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';
    
    // Base
    const baseBox = createFlowBox(ns, 100, 150, 150, 120, '#7c3aed', 'Base YAML');
    svg.appendChild(baseBox);
    
    // Overlay
    const overlayBox = createFlowBox(ns, 350, 150, 150, 120, '#7c3aed', 'Overlay Patches');
    svg.appendChild(overlayBox);
    
    // Kustomize build
    const buildBox = createFlowBox(ns, 600, 150, 150, 120, '#10b981', 'kustomize build');
    svg.appendChild(buildBox);
    
    // Arrows
    drawArrow(ns, svg, 250, 210, 350, 210, '#00d4ff');
    drawArrow(ns, svg, 500, 210, 600, 210, '#00d4ff');
    
    // Labels
    addText(ns, svg, 300, 190, '+', 24, '#f59e0b');
    addText(ns, svg, 550, 190, '=', 24, '#10b981');
}

function createFlowBox(ns, x, y, w, h, color, label) {
    const g = document.createElementNS(ns, 'g');
    
    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', x);
    rect.setAttribute('y', y);
    rect.setAttribute('width', w);
    rect.setAttribute('height', h);
    rect.setAttribute('fill', `${color}20`);
    rect.setAttribute('stroke', color);
    rect.setAttribute('stroke-width', '2');
    rect.setAttribute('rx', '10');
    g.appendChild(rect);
    
    const text = document.createElementNS(ns, 'text');
    text.setAttribute('x', x + w/2);
    text.setAttribute('y', y + h/2);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'middle');
    text.setAttribute('fill', '#ffffff');
    text.setAttribute('font-size', '14');
    text.setAttribute('font-weight', 'bold');
    text.textContent = label;
    g.appendChild(text);
    
    return g;
}

function drawArrow(ns, svg, x1, y1, x2, y2, color) {
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('stroke', color);
    line.setAttribute('stroke-width', '3');
    svg.appendChild(line);
    
    // Arrow tip
    const arrowSize = 10;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const arrowPoints = [
        [x2, y2],
        [x2 - arrowSize * Math.cos(angle - Math.PI/6), y2 - arrowSize * Math.sin(angle - Math.PI/6)],
        [x2 - arrowSize * Math.cos(angle + Math.PI/6), y2 - arrowSize * Math.sin(angle + Math.PI/6)]
    ];
    
    const arrow = document.createElementNS(ns, 'polygon');
    arrow.setAttribute('points', arrowPoints.map(p => p.join(',')).join(' '));
    arrow.setAttribute('fill', color);
    svg.appendChild(arrow);
}

function addText(ns, svg, x, y, text, size, color) {
    const t = document.createElementNS(ns, 'text');
    t.setAttribute('x', x);
    t.setAttribute('y', y);
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('fill', color);
    t.setAttribute('font-size', size);
    t.setAttribute('font-weight', 'bold');
    t.textContent = text;
    svg.appendChild(t);
}

// ===================================
// KEDA FLOW DIAGRAM
// ===================================

function drawKEDAFlow() {
    const svg = document.getElementById('keda-flow');
    if (!svg) return;
    
    const ns = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';
    
    // SQS Queue
    const queueBox = createFlowBox(ns, 50, 100, 180, 100, '#ff9900', 'SQS Queue');
    svg.appendChild(queueBox);
    addText(ns, svg, 140, 250, 'Messages: 0 → 10', 12, '#94a3b8');
    
    // KEDA
    const kedaBox = createFlowBox(ns, 310, 100, 180, 100, '#7c3aed', 'KEDA Scaler');
    svg.appendChild(kedaBox);
    addText(ns, svg, 400, 250, 'Monitors Queue', 12, '#94a3b8');
    
    // Kubernetes
    const k8sBox = createFlowBox(ns, 570, 100, 180, 100, '#00d4ff', 'Kubernetes');
    svg.appendChild(k8sBox);
    addText(ns, svg, 660, 250, 'Scales Pods', 12, '#94a3b8');
    
    // Pods
    const podsY = 320;
    for (let i = 0; i < 3; i++) {
        const podBox = createFlowBox(ns, 580 + i * 60, podsY, 50, 60, '#10b981', '');
        svg.appendChild(podBox);
        addText(ns, svg, 605 + i * 60, podsY + 30, '📦', 20, '#ffffff');
    }
    addText(ns, svg, 660, podsY + 80, 'Worker Pods', 12, '#94a3b8');
    
    // Arrows
    drawArrow(ns, svg, 230, 150, 310, 150, '#00d4ff');
    drawArrow(ns, svg, 490, 150, 570, 150, '#00d4ff');
    drawArrow(ns, svg, 660, 200, 660, 320, '#10b981');
}

// KEDA Demo Animation
let kedaInterval;
document.getElementById('kedaDemo')?.addEventListener('click', function() {
    let messageCount = 0;
    let podCount = 0;
    
    if (kedaInterval) {
        clearInterval(kedaInterval);
        kedaInterval = null;
        this.textContent = '▶️ Simulate Message Flow';
        return;
    }
    
    this.textContent = '⏸️ Stop Simulation';
    
    kedaInterval = setInterval(() => {
        messageCount += Math.floor(Math.random() * 3);
        
        if (messageCount > 5 && podCount < 3) {
            podCount++;
        } else if (messageCount < 3 && podCount > 0) {
            podCount--;
        }
        
        messageCount = Math.max(0, messageCount - podCount);
        
        // Update display (you would update SVG elements here)
        console.log(`Messages: ${messageCount}, Pods: ${podCount}`);
    }, 1000);
});

// ===================================
// KARPENTER FLOW DIAGRAM
// ===================================

function drawKarpenterFlow() {
    const svg = document.getElementById('karpenter-flow');
    if (!svg) return;
    
    const ns = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';
    
    // Pending Pod
    const podBox = createFlowBox(ns, 50, 150, 140, 100, '#f59e0b', 'Pending Pod');
    svg.appendChild(podBox);
    addText(ns, svg, 120, 270, 'cpu: 2, mem: 4Gi', 11, '#94a3b8');
    
    // Karpenter
    const karpenterBox = createFlowBox(ns, 270, 150, 160, 100, '#7c3aed', 'Karpenter');
    svg.appendChild(karpenterBox);
    addText(ns, svg, 350, 270, 'Analyzes Requirements', 11, '#94a3b8');
    
    // EC2 API
    const ec2Box = createFlowBox(ns, 510, 150, 140, 100, '#ff9900', 'EC2 API');
    svg.appendChild(ec2Box);
    addText(ns, svg, 580, 270, 'Launches Instance', 11, '#94a3b8');
    
    // New Node
    const nodeBox = createFlowBox(ns, 730, 150, 140, 100, '#10b981', 'New Node');
    svg.appendChild(nodeBox);
    addText(ns, svg, 800, 270, 't3.large (exact fit)', 11, '#94a3b8');
    
    // Arrows
    drawArrow(ns, svg, 190, 200, 270, 200, '#00d4ff');
    drawArrow(ns, svg, 430, 200, 510, 200, '#00d4ff');
    drawArrow(ns, svg, 650, 200, 730, 200, '#10b981');
    
    // Timeline
    addText(ns, svg, 450, 350, '⚡ 30-60 seconds', 16, '#10b981');
}

// ===================================
// OPERATOR FLOW DIAGRAM
// ===================================

function drawOperatorFlow() {
    const svg = document.getElementById('operator-flow');
    if (!svg) return;
    
    const ns = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';
    
    // User applies CR
    const userBox = createFlowBox(ns, 50, 100, 160, 80, '#00d4ff', 'User applies CR');
    svg.appendChild(userBox);
    addText(ns, svg, 130, 200, 'kubectl apply -f', 11, '#94a3b8');
    
    // API Server
    const apiBox = createFlowBox(ns, 280, 100, 160, 80, '#7c3aed', 'API Server');
    svg.appendChild(apiBox);
    addText(ns, svg, 360, 200, 'Stores in etcd', 11, '#94a3b8');
    
    // Operator watches
    const operatorBox = createFlowBox(ns, 510, 100, 160, 80, '#f59e0b', 'Operator');
    svg.appendChild(operatorBox);
    addText(ns, svg, 590, 200, 'Watches for changes', 11, '#94a3b8');
    
    // Creates resources
    const resourcesY = 280;
    const resources = ['Pods', 'Services', 'ConfigMaps', 'Secrets'];
    resources.forEach((res, i) => {
        const resBox = createFlowBox(ns, 150 + i * 160, resourcesY, 130, 70, '#10b981', res);
        svg.appendChild(resBox);
    });
    
    addText(ns, svg, 450, resourcesY + 100, '✅ Operator creates and manages all resources', 14, '#10b981');
    
    // Arrows
    drawArrow(ns, svg, 210, 140, 280, 140, '#00d4ff');
    drawArrow(ns, svg, 440, 140, 510, 140, '#00d4ff');
    drawArrow(ns, svg, 590, 180, 450, 280, '#10b981');
}

// ===================================
// INITIALIZE ALL DIAGRAMS
// ===================================

function initializeDiagrams() {
    drawK8sArchitecture();
    drawKustomizeFlow();
    drawKEDAFlow();
    drawKarpenterFlow();
    drawOperatorFlow();
}

// Wait for DOM to load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeDiagrams);
} else {
    initializeDiagrams();
}

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and diagrams
document.querySelectorAll('.info-card, .diagram-container, .comparison-card, .benefit-card, .operator-card, .summary-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// SMOOTH SCROLL FOR NAVIGATION
// ===================================

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===================================
// KEYBOARD NAVIGATION
// ===================================

document.addEventListener('keydown', (e) => {
    const sections = Array.from(document.querySelectorAll('.section'));
    const currentIndex = sections.findIndex(section => {
        const rect = section.getBoundingClientRect();
        return rect.top >= 0 && rect.top < window.innerHeight / 2;
    });
    
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (currentIndex < sections.length - 1) {
            sections[currentIndex + 1].scrollIntoView({ behavior: 'smooth' });
        }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (currentIndex > 0) {
            sections[currentIndex - 1].scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ===================================
// CONSOLE EASTER EGG
// ===================================

console.log('%c☸️ Kubernetes Deep Dive', 'font-size: 24px; font-weight: bold; color: #00d4ff;');
console.log('%cBuilt for cloud-native enthusiasts 🚀', 'font-size: 14px; color: #7c3aed;');
console.log('%cNavigate with arrow keys or PageUp/PageDown', 'font-size: 12px; color: #94a3b8;');
