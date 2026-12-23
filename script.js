// Căn hộ: x, y là tọa độ tính bằng % chiều rộng/chiều cao ảnh mặt bằng (0–100).
// Điền dữ liệu giỏ hàng vào đây sau khi có tọa độ từng căn.
const rungHongPolicy = [
    'HTLS + ân hạn gốc 10% | 30 tháng',
    'Đến khi nhận nhà, TTS 95%: chiết khấu 15%',
    'TTS 70%: chiết khấu 11%',
    'TT chuẩn: chiết khấu 2%',
    'Ưu đãi đặc biệt khi thân thiết: chiết khấu 0,5%',
    'Miễn thủ tục bảo lãnh: chiết khấu 0,5%',
];

const rungHongSchedule = [
    'TTS 95% (đến khi nhận nhà): chiết khấu 15%',
    'TTS 70%: chiết khấu 11%',
    'TT chuẩn: chiết khấu 2%',
    'HTLS + ân hạn gốc 10% | 30 tháng',
];

const units = [
    {
        code: 'TN3-19A', x: 52.8, y: 42.4, status: 'available',
        type: 'Nhà phố Trung tâm', floors: '3 tầng + tum', orientation: 'Đông Bắc',
        landArea: 129.6, buildArea: 103.85, floorArea: 294.25, price: 10047363913,
        frontage: '7,2 m', floor1Height: '4,1 m',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'HH2-08', x: 40.9, y: 42.4, status: 'available',
        type: 'Nhà phố Trung tâm', floors: '3 tầng + tum', orientation: 'Tây Bắc',
        landArea: 144.0, buildArea: 104.45, floorArea: 298.21, price: 12086594294,
        frontage: '7,2 m', floor1Height: '4,1 m',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'TN-42', x: 46.0, y: 39.8, status: 'available',
        type: 'Nhà phố Trung tâm', floors: '3 tầng + tum', orientation: 'Tây Nam',
        landArea: 144.0, buildArea: 107.45, floorArea: 303.58, price: 13760385530,
        frontage: '7,2 m', floor1Height: '4,1 m',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'HH2-16', x: 40.9, y: 47.2, status: 'available',
        type: 'Nhà phố Trung tâm', floors: '3 tầng + tum', orientation: 'Tây Bắc',
        landArea: 144.0, buildArea: 104.45, floorArea: 298.21, price: 11993074166,
        frontage: '7,2 m', floor1Height: '4,1 m',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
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
    if (e.target.closest('.unit')) return;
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

const unitInfo = document.getElementById('unitInfo');

function fmtVnd(n) {
    return n.toLocaleString('vi-VN') + ' đ';
}

function fmtBillion(n) {
    return (n / 1e9).toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' tỷ';
}

function fmtM2(n) {
    return n.toLocaleString('vi-VN', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + ' m²';
}

const giftByType = {
    'Nhà phố Trung tâm': 150000000,
    'Nhà phố Vườn': 50000000,
    'Biệt thự phố': 100000000,
};

const discountOptions = [
    { label: 'Ưu đãi thành viên thân thiết', rate: 0.005 },
    { label: 'Không nhận bảo lãnh ngân hàng', rate: 0.005 },
];

function discountRows(u) {
    const options = discountOptions.map((d) =>
        `<tr><th>${d.label} (${(d.rate * 100).toLocaleString('vi-VN')}%)</th><td>${fmtBillion(u.price * d.rate)}</td></tr>`
    ).join('');
    const gift = giftByType[u.type];
    const giftRow = gift
        ? `<tr><th>Quà tặng (trừ thẳng vào giá)</th><td>${fmtBillion(gift)}</td></tr>
           <tr><th>Giá sau trừ quà tặng</th><td>${fmtBillion(u.price - gift)}</td></tr>`
        : '<tr><th>Quà tặng (trừ thẳng vào giá)</th><td class="pending">Chưa có dữ liệu</td></tr>';
    return options + giftRow;
}

function showUnit(u) {
    const pricePerM2 = Math.round(u.price / u.landArea);
    const rows = [
        ['Loại sản phẩm', u.type],
        ['Số tầng', u.floors],
        ['Hướng', u.orientation],
        ['Diện tích đất', fmtM2(u.landArea)],
        ['Diện tích xây dựng', fmtM2(u.buildArea)],
        ['Tổng diện tích sàn', fmtM2(u.floorArea)],
        ['Mặt ngang', u.frontage],
        ['Chiều cao tầng 1', u.floor1Height],
        ['Giá bán (gồm VAT, KPBT)', `${fmtBillion(u.price)} (${fmtVnd(u.price)})`],
        ['Đơn giá đất / m²', fmtVnd(pricePerM2)],
    ];
    const table = rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('') + discountRows(u);
    const policy = u.policy
        ? `<h4>Chính sách bán hàng</h4><ul>${u.policy.map((t) => `<li>${t}</li>`).join('')}</ul>`
        : '<p class="note">Chính sách và lịch thanh toán riêng cho căn này chưa có trong dữ liệu.</p>';
    const schedule = u.paymentSchedule
        ? `<h4>Chiết khấu theo lịch thanh toán</h4><ul>${u.paymentSchedule.map((t) => `<li>${t}</li>`).join('')}</ul>`
        : '<p class="note">Chiết khấu theo lịch thanh toán chưa có dữ liệu.</p>';
    unitInfo.innerHTML = `
        <div class="unit-info-head">
            <strong>${u.code}</strong>
            <button class="unit-info-close" aria-label="Đóng">×</button>
        </div>
        <table>${table}</table>
        ${policy}
        ${schedule}
    `;
    unitInfo.hidden = false;
    unitInfo.querySelector('.unit-info-close').addEventListener('click', () => { unitInfo.hidden = true; });
}

function renderUnits() {
    unitsLayer.innerHTML = '';
    units.forEach((u) => {
        const el = document.createElement('div');
        el.className = `unit ${u.status || 'available'}`;
        el.style.left = `${u.x}%`;
        el.style.top = `${u.y}%`;
        el.textContent = u.code;
        el.title = `${u.code} · ${fmtBillion(u.price)}`;
        el.addEventListener('click', (e) => { e.stopPropagation(); showUnit(u); });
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
