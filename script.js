// Sample Unit Data
const unitData = [
    // Block A
    { id: 'A01', block: 'A', name: 'A01', area: 50, price: 1500000000, status: 'available', description: 'Căn hộ cao cấp' },
    { id: 'A02', block: 'A', name: 'A02', area: 55, price: 1600000000, status: 'available', description: 'View xanh' },
    { id: 'A03', block: 'A', name: 'A03', area: 60, price: 1700000000, status: 'booked', description: 'Giữ chỗ' },
    { id: 'A04', block: 'A', name: 'A04', area: 65, price: 1800000000, status: 'sold', description: 'Đã bán' },

    // Block B
    { id: 'B01', block: 'B', name: 'B01', area: 70, price: 2000000000, status: 'available', description: 'Căn góc tốt' },
    { id: 'B02', block: 'B', name: 'B02', area: 75, price: 2100000000, status: 'available', description: 'View hồ' },
    { id: 'B03', block: 'B', name: 'B03', area: 80, price: 2200000000, status: 'booked', description: 'Giữ chỗ' },

    // Block C
    { id: 'C01', block: 'C', name: 'C01', area: 85, price: 2300000000, status: 'available', description: 'Penthouse' },
    { id: 'C02', block: 'C', name: 'C02', area: 90, price: 2400000000, status: 'available', description: 'Luxury' },

    // Block D
    { id: 'D01', block: 'D', name: 'D01', area: 45, price: 1300000000, status: 'available', description: 'Nhỏ gọn' },
    { id: 'D02', block: 'D', name: 'D02', area: 48, price: 1400000000, status: 'sold', description: 'Đã bán' },
    { id: 'D03', block: 'D', name: 'D03', area: 52, price: 1500000000, status: 'available', description: 'Standard' },

    // Block E
    { id: 'E01', block: 'E', name: 'E01', area: 100, price: 2500000000, status: 'available', description: 'Large' },
    { id: 'E02', block: 'E', name: 'E02', area: 105, price: 2600000000, status: 'booked', description: 'Giữ chỗ' },
    { id: 'E03', block: 'E', name: 'E03', area: 110, price: 2700000000, status: 'available', description: 'XL' },

    // Block F
    { id: 'F01', block: 'F', name: 'F01', area: 55, price: 1600000000, status: 'available', description: 'Tri ân' },
    { id: 'F02', block: 'F', name: 'F02', area: 60, price: 1700000000, status: 'available', description: 'VIP' },
];

// Status Colors
const statusColors = {
    available: '#4caf50',
    booked: '#ff9800',
    sold: '#f44336'
};

const statusLabels = {
    available: 'Còn trống',
    booked: 'Giữ chỗ',
    sold: 'Đã bán'
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeUnitsPanel();
    setupEventListeners();
    setupMapInteractions();
});

// Initialize units panel
function initializeUnitsPanel() {
    const unitsList = document.getElementById('unitsList');
    unitsList.innerHTML = '';

    unitData.forEach(unit => {
        const unitItem = document.createElement('div');
        unitItem.className = 'unit-item';
        unitItem.innerHTML = `
            <span class="unit-name">${unit.name}</span>
            <span class="unit-price">${formatPrice(unit.price)}</span>
        `;
        unitItem.addEventListener('click', () => showUnitDetail(unit));
        unitsList.appendChild(unitItem);
    });
}

// Format price
function formatPrice(price) {
    if (price >= 1000000000) {
        return (price / 1000000000).toFixed(2) + ' tỷ';
    } else if (price >= 1000000) {
        return (price / 1000000).toFixed(0) + ' tr';
    }
    return price.toString();
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterUnits(filter);
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Search
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const keyword = e.target.value.toLowerCase();
        searchUnits(keyword);
    });

    // Modal close
    const modal = document.getElementById('unitModal');
    const closeBtn = document.querySelector('.close');
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // Zoom controls
    document.getElementById('zoomIn').addEventListener('click', zoomIn);
    document.getElementById('zoomOut').addEventListener('click', zoomOut);
}

// Setup map interactions
function setupMapInteractions() {
    const blocks = document.querySelectorAll('.block');
    blocks.forEach(block => {
        block.addEventListener('click', () => {
            const blockName = block.dataset.block;
            const blockUnits = unitData.filter(u => u.block === blockName);
            showBlockUnits(blockName, blockUnits);
        });
    });
}

// Filter units
function filterUnits(filter) {
    let filtered;

    switch(filter) {
        case 'price-low':
            filtered = unitData.sort((a, b) => a.price - b.price).slice(0, 5);
            break;
        case 'price-high':
            filtered = unitData.sort((a, b) => b.price - a.price).slice(0, 5);
            break;
        case 'available':
            filtered = unitData.filter(u => u.status === 'available');
            break;
        default:
            filtered = unitData;
    }

    updateUnitsList(filtered);
}

// Search units
function searchUnits(keyword) {
    const filtered = unitData.filter(u =>
        u.id.toLowerCase().includes(keyword) ||
        u.name.toLowerCase().includes(keyword) ||
        u.block.toLowerCase().includes(keyword)
    );
    updateUnitsList(filtered);
}

// Update units list display
function updateUnitsList(units) {
    const unitsList = document.getElementById('unitsList');
    unitsList.innerHTML = '';

    units.forEach(unit => {
        const unitItem = document.createElement('div');
        unitItem.className = 'unit-item';
        unitItem.style.borderLeft = `4px solid ${statusColors[unit.status]}`;
        unitItem.innerHTML = `
            <span class="unit-name">${unit.name}</span>
            <span class="unit-price">${formatPrice(unit.price)}</span>
        `;
        unitItem.addEventListener('click', () => showUnitDetail(unit));
        unitsList.appendChild(unitItem);
    });
}

// Show unit detail
function showUnitDetail(unit) {
    const modal = document.getElementById('unitModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <div class="modal-detail">
            <h2>${unit.name}</h2>
            <div class="detail-row">
                <span class="detail-label">Khu:</span>
                <span class="detail-value">Khu ${unit.block}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Diện tích:</span>
                <span class="detail-value">${unit.area} m²</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Giá:</span>
                <span class="detail-value" style="color: #ff6b9d;">${formatPrice(unit.price)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Trạng thái:</span>
                <span class="detail-value" style="color: ${statusColors[unit.status]};">
                    ${statusLabels[unit.status]}
                </span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Mô tả:</span>
                <span class="detail-value">${unit.description}</span>
            </div>
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
                <button style="
                    width: 100%;
                    padding: 12px;
                    background: #4caf50;
                    color: white;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                    font-weight: 600;
                    font-size: 16px;
                ">Liên hệ tư vấn</button>
            </div>
        </div>
    `;

    modal.classList.add('show');
}

// Show block units
function showBlockUnits(blockName, units) {
    const unitsList = document.getElementById('unitsList');
    unitsList.innerHTML = '';

    const header = document.createElement('div');
    header.style.cssText = `
        padding: 12px 15px;
        background: #f0f0f0;
        font-weight: 700;
        border-bottom: 1px solid #ddd;
        color: #2d5f4f;
    `;
    header.textContent = `Khu ${blockName} (${units.length} căn)`;
    unitsList.appendChild(header);

    units.forEach(unit => {
        const unitItem = document.createElement('div');
        unitItem.className = 'unit-item';
        unitItem.style.borderLeft = `4px solid ${statusColors[unit.status]}`;
        unitItem.innerHTML = `
            <span class="unit-name">${unit.name}</span>
            <span class="unit-price">${formatPrice(unit.price)}</span>
        `;
        unitItem.addEventListener('click', () => showUnitDetail(unit));
        unitsList.appendChild(unitItem);
    });
}

// Zoom functionality
let currentZoom = 1;

function zoomIn() {
    currentZoom += 0.2;
    updateZoom();
}

function zoomOut() {
    if (currentZoom > 0.5) {
        currentZoom -= 0.2;
        updateZoom();
    }
}

function updateZoom() {
    const floorMap = document.getElementById('floorMap');
    floorMap.style.transform = `scale(${currentZoom})`;
    floorMap.style.transformOrigin = 'top left';
}

// Tab switching
document.querySelectorAll('.tab-item').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
    });
});
