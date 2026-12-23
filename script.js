// Căn hộ: x, y là tọa độ tính bằng % chiều rộng/chiều cao ảnh mặt bằng (0–100).
// Điền dữ liệu giỏ hàng vào đây sau khi có tọa độ từng căn.
const units = [
    { code: 'TN3-19A', x: 52.8, y: 42.4, status: 'available', price: '10,05 tỷ' },
    { code: 'HH2-08', x: 40.9, y: 42.4, status: 'available', price: '12,09 tỷ' },
    { code: 'TN-42', x: 46.0, y: 39.8, status: 'available', price: '13,76 tỷ' },
    { code: 'HH2-16', x: 40.9, y: 47.2, status: 'available', price: '11,99 tỷ' },
];

const viewer = document.getElementById('viewer');
const stage = document.getElementById('stage');
const img = document.getElementById('planImg');
const unitsLayer = document.getElementById('unitsLayer');

const MAX_SCALE = 6;
let minScale = 1;
let scale = 1;
let tx = 0;
let ty = 0;

function clampPosition() {
    const w = img.offsetWidth * scale;
    const h = img.offsetHeight * scale;
    const vw = viewer.clientWidth;
    const vh = viewer.clientHeight;
    tx = w <= vw ? (vw - w) / 2 : Math.min(0, Math.max(vw - w, tx));
    ty = h <= vh ? (vh - h) / 2 : Math.min(0, Math.max(vh - h, ty));
}

function render() {
    clampPosition();
    stage.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
}

function zoomAt(newScale, cx, cy) {
    const clamped = Math.min(MAX_SCALE, Math.max(minScale, newScale));
    const ratio = clamped / scale;
    tx = cx - (cx - tx) * ratio;
    ty = cy - (cy - ty) * ratio;
    scale = clamped;
    render();
}

function fitToViewer() {
    const vw = viewer.clientWidth;
    const vh = viewer.clientHeight;
    const baseW = img.offsetWidth;
    const baseH = img.offsetHeight;
    scale = Math.min(vw / baseW, vh / baseH);
    minScale = scale;
    tx = (vw - baseW * scale) / 2;
    ty = (vh - baseH * scale) / 2;
    render();
}

function centerPoint() {
    return { x: viewer.clientWidth / 2, y: viewer.clientHeight / 2 };
}

document.getElementById('zoomIn').addEventListener('click', () => {
    const c = centerPoint();
    zoomAt(scale * 1.3, c.x, c.y);
});

document.getElementById('zoomOut').addEventListener('click', () => {
    const c = centerPoint();
    zoomAt(scale / 1.3, c.x, c.y);
});

document.getElementById('zoomReset').addEventListener('click', fitToViewer);

viewer.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = viewer.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    zoomAt(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15), cx, cy);
}, { passive: false });

let dragging = false;
let lastX = 0;
let lastY = 0;
const pointers = new Map();
let pinchDist = 0;

viewer.addEventListener('pointerdown', (e) => {
    viewer.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
        dragging = true;
        viewer.classList.add('dragging');
        lastX = e.clientX;
        lastY = e.clientY;
    }
    if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
    }
});

viewer.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const rect = viewer.getBoundingClientRect();

    if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const cx = (a.x + b.x) / 2 - rect.left;
        const cy = (a.y + b.y) / 2 - rect.top;
        if (pinchDist > 0) zoomAt(scale * (dist / pinchDist), cx, cy);
        pinchDist = dist;
        return;
    }

    if (dragging) {
        tx += e.clientX - lastX;
        ty += e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        render();
    }
});

function endPointer(e) {
    pointers.delete(e.pointerId);
    if (pointers.size === 0) {
        dragging = false;
        viewer.classList.remove('dragging');
    }
    if (pointers.size === 1) {
        const [p] = [...pointers.values()];
        lastX = p.x;
        lastY = p.y;
        dragging = true;
    }
}
viewer.addEventListener('pointerup', endPointer);
viewer.addEventListener('pointercancel', endPointer);

function renderUnits() {
    unitsLayer.innerHTML = '';
    units.forEach((u) => {
        const el = document.createElement('div');
        el.className = `unit ${u.status || 'available'}`;
        el.style.left = `${u.x}%`;
        el.style.top = `${u.y}%`;
        el.textContent = u.code;
        el.title = `${u.code}${u.price ? ' · ' + u.price : ''}`;
        unitsLayer.appendChild(el);
    });
}

const zonePlans = {
    'rung-hong': { src: 'plans/rung-hong.jpg', alt: 'Mặt bằng Rừng Hồng' },
    'retreat-forest': { src: 'plans/retreat-forest.jpg', alt: 'Mặt bằng Retreat Forest' },
    'rung-phuong': { src: 'plans/rung-phuong.jpg', alt: 'Mặt bằng Rừng Phượng' },
};

document.querySelectorAll('.zone-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        const plan = zonePlans[btn.dataset.zone];
        if (!plan) return;
        document.querySelectorAll('.zone-btn').forEach((b) => b.classList.toggle('active', b === btn));
        img.alt = plan.alt;
        img.onload = fitToViewer;
        img.src = plan.src;
    });
});

function init() {
    if (img.complete) fitToViewer();
    else img.addEventListener('load', fitToViewer);
    renderUnits();
}

window.addEventListener('resize', fitToViewer);
init();
