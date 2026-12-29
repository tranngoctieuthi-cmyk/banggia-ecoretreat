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
        code: 'TN3-19A', poly: [[54.2, 40.99], [55.19, 40.95], [55.22, 43.52], [54.21, 43.52]], x: 52.8, y: 42.4, status: 'available',
        type: 'Nhà phố Trung tâm', floors: '3 tầng + tum', orientation: 'Đông Bắc',
        landArea: 129.6, buildArea: 103.85, floorArea: 294.25, price: 10047363913,
        frontage: '7,2 m', floor1Height: '4,1 m',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'HH2-08', poly: [[39.48, 41.34], [42.31, 41.32], [42.31, 42.34], [39.48, 42.36]], x: 40.9, y: 42.4, status: 'available',
        type: 'Nhà phố Trung tâm', floors: '3 tầng + tum', orientation: 'Tây Bắc',
        landArea: 144.0, buildArea: 104.45, floorArea: 298.21, price: 12086594294,
        frontage: '7,2 m', floor1Height: '4,1 m',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'TN-42', poly: [[45.82, 37.94], [46.83, 37.93], [46.84, 40.75], [45.86, 40.76]], x: 46.0, y: 39.8, status: 'available',
        type: 'Nhà phố Trung tâm', floors: '3 tầng + tum', orientation: 'Tây Nam',
        landArea: 144.0, buildArea: 107.5, floorArea: 303.6, price: 13700000000,
        frontage: '7,2 m', floor1Height: '4,1 m',
        poster: 'images/unit-tn-42.jpg', video: ['videos/tn-42.mp4', 'videos/tn-42-2.mp4'],
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'HH2-16', poly: [[39.5, 45.66], [42.34, 45.64], [42.33, 46.92], [39.5, 46.94]], x: 40.9, y: 47.2, status: 'available',
        type: 'Nhà phố Trung tâm', floors: '3 tầng + tum', orientation: 'Tây Bắc',
        landArea: 144.0, buildArea: 104.45, floorArea: 298.21, price: 11993074166,
        frontage: '7,2 m', floor1Height: '4,1 m',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'QT1-72', x: 89.22, y: 70.54, status: 'available', poly: [[88.66, 69.16], [89.48, 69.13], [89.5, 71.22], [89.49, 71.22], [89.49, 71.24], [88.68, 71.25]],
        type: 'Nhà phố Vườn', floors: '3 tầng + tum', orientation: 'Tây Nam',
        landArea: 81.0, buildArea: 64.21, floorArea: 191.02, price: 6048601348,
        frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'QT1-22', x: 63.73, y: 70.42, status: 'available', poly: [[63.3, 71.45], [63.3, 69.39], [64.15, 69.4], [64.15, 71.45]],
        type: 'Nhà phố Vườn', floors: '3 tầng + tum', orientation: 'Tây Nam',
        landArea: 87.0, buildArea: 64.15, floorArea: 190.96, price: 6204382222,
        frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'QT1-30', x: 67.78, y: 70.38, status: 'available', poly: [[67.26, 71.41], [67.23, 69.36], [68.3, 69.36], [68.31, 71.41]],
        type: 'Nhà phố Vườn', floors: '3 tầng + tum', orientation: 'Tây Nam',
        landArea: 108.75, buildArea: 70.38, floorArea: 209.73, price: 7320000000,
        frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
        poster: 'images/unit-qt1-30.jpg',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'HH6-09A', x: 29.21, y: 38.22, status: 'available', poly: [[28.12, 37.42], [30.93, 38.2], [30.32, 39.02], [27.47, 38.24]],
        type: 'Nhà phố Trung tâm', floors: '3 tầng + tum', orientation: 'Tây Nam',
        landArea: 144, buildArea: 104.5, floorArea: 298.2, price: 12100000000,
        frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
        poster: 'images/unit-hh6-09a.jpg', video: 'videos/hh6-09a.mp4',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'QT2-19', x: 69.59, y: 72.42, status: 'available', poly: [[69.18, 73.44], [69.17, 71.39], [70.0, 71.4], [70.03, 73.45]],
        type: 'Nhà phố Vườn', floors: '3 tầng + tum', orientation: 'Đông Bắc',
        landArea: 87.0, buildArea: 64.15, floorArea: 190.96, price: 5683971422,
        frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
        policy: rungHongPolicy, paymentSchedule: rungHongSchedule,
    },
    {
        code: 'B-15A', zone: 'retreat-forest', x: 60.54, y: 35.25, status: 'available', poly: [[60.46, 36.24], [60.64, 36.1], [60.88, 35.88], [60.93, 35.6], [60.42, 33.63], [59.91, 34.06]],
        type: 'Villa Rừng - SL', floors: 'Chưa có dữ liệu', orientation: 'Đông Nam',
        landArea: 209.3, buildArea: 119.3, floorArea: 273.4, price: 17521270728,
        frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
    },
    {
        code: 'B8-52', zone: 'retreat-forest', x: 61.03, y: 20.07, status: 'available', poly: [[60.91, 21.09], [61.47, 20.88], [61.2, 18.54], [60.64, 18.75], [60.91, 21.09]],
        type: 'Villa Rừng - SL', floors: 'Chưa có dữ liệu', orientation: 'Đông Nam',
        landArea: 209.0, buildArea: 119.3, floorArea: 265.7, price: 16167620741,
        frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
    },
];
// Phiếu tính giá B8-52 (Retreat Forest)
Object.assign(units.find((u) => u.code === 'B8-52'), {
    gift: 200000000,
    methods: [
        { id: 'chuan', label: 'Thanh toán theo tiến độ chuẩn (0%)', rate: 0, schedule: '' },
        { id: 'htls', label: 'Vay NH có HTLS (0%)', rate: 0, schedule: '' },
        { id: 'tts95', label: 'Thanh toán sớm 95% (12%)', rate: 0.12, schedule: '' },
        { id: 'tts70', label: 'Thanh toán sớm 70% (9%)', rate: 0.09, schedule: '' },
    ],
    officialFinal: { chuan: 15865962426, htls: 15865962426, tts95: 13939841878, tts70: 14421372015 },
    schedules: {
        chuan: [
            'Cọc 500 triệu: 11/07/2026',
            '10% trong 7 ngày kể từ ký VBTT (18/07/2026): 1.109 tỷ',
            'Ký HĐMB dự kiến: 01/10/2026 (10%)',
            '10% mỗi đợt, không muộn hơn 20/10/2026, 20/01/2027, 20/04/2027, 20/07/2027: 1,579 tỷ mỗi đợt',
            '45% khi bàn giao, dự kiến 01/12/2027: 7,243 tỷ',
            '5% khi nhận Giấy chứng nhận quyền sở hữu: 726 triệu',
        ],
        htls: [
            'Cọc 200 triệu: 11/07/2026',
            '10% trong 7 ngày kể từ ký VBTT (18/07/2026): 1,409 tỷ',
            'Ký HĐMB dự kiến: 10/2026 (10%)',
            'Ngân hàng giải ngân 40% trong 30 ngày từ ký HĐMB: 6,317 tỷ',
            '15% khi bàn giao, dự kiến 01/12/2027: 2,505 tỷ',
            'Ngân hàng giải ngân 30% khi bàn giao: 4,738 tỷ',
            '5% khi nhận Giấy chứng nhận quyền sở hữu: 726 triệu',
        ],
        tts95: [
            'Cọc 500 triệu: 11/07/2026',
            '10% trong 7 ngày kể từ ký VBTT (18/07/2026): 1,109 tỷ',
            'Ký HĐMB dự kiến: 10/2026 (10%)',
            '85% không muộn hơn ngày theo thông báo (chưa có ngày cụ thể): 13,488 tỷ',
            'Phí bảo trì 72,6 triệu khi bàn giao (12/2027)',
            '5% khi nhận Giấy chứng nhận quyền sở hữu: 726 triệu',
        ],
        tts70: [
            'Cọc 500 triệu: 11/07/2026',
            '10% trong 7 ngày kể từ ký VBTT (18/07/2026): 1,109 tỷ',
            'Ký HĐMB dự kiến: 10/2026 (10%)',
            '60% không muộn hơn ngày theo thông báo (chưa có ngày cụ thể): 9,476 tỷ',
            '25% khi bàn giao, dự kiến 12/2027: 4,084 tỷ',
            '5% khi nhận Giấy chứng nhận quyền sở hữu: 726 triệu',
        ],
    },
});

// R5 (Retreat Forest): có trong phiếu tính giá, chưa có vị trí trên mặt bằng
units.push({
    code: 'R5', zone: 'retreat-forest', status: 'available',
    type: 'Chưa có dữ liệu', floors: 'Chưa có dữ liệu', orientation: 'Chưa có dữ liệu',
    landArea: 196.3, buildArea: 'Chưa có dữ liệu', floorArea: 'Chưa có dữ liệu', price: 17859134097,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
    gift: 0,
    methods: [{ id: 'chuan', label: 'Thanh toán theo tiến độ chuẩn (0%)', rate: 0, schedule: '' }],
    officialFinal: { chuan: 17859134097 },
    schedules: {
        chuan: [
            'Cọc 500 triệu: 12/09/2026',
            '10% trong 7 ngày kể từ ký VBTT (16/12/2026): 1,278 tỷ',
            'Ký HĐMB dự kiến: 16/12/2026 (10%)',
            '10% mỗi đợt, không muộn hơn 20/10/2026, 20/01/2027, 20/04/2027, 20/07/2027: 1,778 tỷ mỗi đợt',
            '45% khi bàn giao, dự kiến 12/2027: 8,154 tỷ',
            '5% khi nhận Giấy chứng nhận quyền sở hữu: 816 triệu',
        ],
    },
});

// Phiếu tính giá B-15A (Retreat Forest): phương án thanh toán, giá cuối theo phiếu, lịch thanh toán, quà tặng.
Object.assign(units.find((u) => u.code === 'B-15A'), {
    gift: 200000000,
    methods: [
        { id: 'chuan', label: 'Thanh toán theo tiến độ chuẩn (0%)', rate: 0, schedule: '' },
        { id: 'htls', label: 'Vay NH có HTLS (0%)', rate: 0, schedule: '' },
        { id: 'tts95', label: 'Thanh toán sớm 95% (12%)', rate: 0.12, schedule: '' },
        { id: 'tts70', label: 'Thanh toán sớm 70% (9%)', rate: 0.09, schedule: '' },
    ],
    officialFinal: { chuan: 17212842835, htls: 17212842835, tts95: 15125064765, tts70: 15647009282 },
    policy: [
        'Thanh toán sớm 95%: chiết khấu 12%',
        'Thanh toán sớm 70%: chiết khấu 9%',
        'Không nhận bảo lãnh ngân hàng: chiết khấu 0,5% (đã gồm trong giá theo phiếu)',
        'Quà tặng: 200 triệu, trừ thẳng vào giá',
    ],
    schedules: {
        chuan: [
            'Cọc 500 triệu: 11/07/2026',
            '10% trong 7 ngày kể từ ký VBTT (18/07/2026): 1.244 tỷ',
            'Ký HĐMB dự kiến: 01/10/2026 (10%)',
            '10% mỗi đợt, không muộn hơn 20/10/2026, 20/01/2027, 20/04/2027, 20/07/2027: 1,713 tỷ mỗi đợt',
            '45% khi bàn giao, dự kiến 01/12/2027: 7,859 tỷ',
            '5% khi nhận Giấy chứng nhận quyền sở hữu: 787 triệu',
        ],
        htls: [
            'Cọc 200 triệu: 11/07/2026',
            '10% trong 7 ngày kể từ ký VBTT (18/07/2026): 1.544 tỷ',
            'Ký HĐMB dự kiến: 01/10/2026 (10%)',
            'Ngân hàng giải ngân 40% trong 30 ngày từ ký HĐMB: 6,854 tỷ',
            '15% khi bàn giao, dự kiến 12/2027: 2,718 tỷ',
            'Ngân hàng giải ngân 30% khi bàn giao: 5,140 tỷ',
            '5% khi nhận Giấy chứng nhận quyền sở hữu: 787 triệu',
        ],
        tts95: [
            'Cọc 500 triệu: 11/07/2026',
            '10% trong 7 ngày kể từ ký VBTT (18/07/2026): 1.244 tỷ',
            'Ký HĐMB dự kiến: 10/2026 (10%)',
            '85% không muộn hơn ngày theo thông báo (chưa có ngày cụ thể): 14,633 tỷ',
            'Phí bảo trì 78,7 triệu khi bàn giao (12/2027)',
            '5% khi nhận Giấy chứng nhận quyền sở hữu: 787 triệu',
        ],
        tts70: [
            'Cọc 500 triệu: 11/07/2026',
            '10% trong 7 ngày kể từ ký VBTT (18/07/2026): 1.244 tỷ',
            'Ký HĐMB dự kiến: 10/2026 (10%)',
            '60% không muộn hơn ngày theo thông báo (chưa có ngày cụ thể): 10,280 tỷ',
            '25% khi bàn giao, dự kiến 12/2027: 4,432 tỷ',
            '5% khi nhận Giấy chứng nhận quyền sở hữu: 787 triệu',
        ],
    },
});


const viewer = document.getElementById('viewer');
const stage = document.getElementById('stage');
const img = document.getElementById('planImg');
units.push({
    code: 'TN5-03', zone: 'rung-phuong', x: 34.1, y: 13.7, status: 'available',
    type: 'Nhà phố Đại Lô (7.2x20)', floors: '3 tầng + tum', orientation: 'Đông Nam',
    landArea: 144, buildArea: 'Chưa có dữ liệu', floorArea: 285, price: 14600000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
units.push({
    code: 'TN5-15A', zone: 'rung-phuong', x: 34.1, y: 23.1, status: 'available',
    type: 'Nhà phố Đại Lô (7.2x20)', floors: '3 tầng + tum', orientation: 'Đông Nam',
    landArea: 144, buildArea: 'Chưa có dữ liệu', floorArea: 287, price: 14400000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
units.push({
    code: 'QT-157', zone: 'rung-phuong', x: 35.7, y: 45.0, status: 'available',
    type: 'Nhà phố Đại Lô (7.2x20)', floors: '3 tầng + tum', orientation: 'Đông Bắc',
    landArea: 144, buildArea: 'Chưa có dữ liệu', floorArea: 280, price: 14200000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
units.push({
    code: 'B-20', zone: 'retreat-forest', x: 58.1, y: 40.6, status: 'available',
    type: 'Villa Rừng ĐB Đơn lập hầm', floors: 'Chưa có dữ liệu', orientation: 'Tây Bắc',
    landArea: 439, buildArea: 174, floorArea: 565.7, price: 42100000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
units.push({
    code: 'B1-21', zone: 'retreat-forest', x: 61.8, y: 46.2, status: 'available',
    type: 'Dinh thự Rừng - Rẻ Quạt', floors: 'Chưa có dữ liệu', orientation: 'Đông Bắc',
    landArea: 576.5, buildArea: 178, floorArea: 582, price: 62300000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
units.push({
    code: 'B10-30', zone: 'retreat-forest', x: 38.6, y: 37.3, status: 'available',
    type: 'Dinh thự Rừng - Rẻ Quạt', floors: 'Chưa có dữ liệu', orientation: 'Đông Bắc',
    landArea: 576.5, buildArea: 178, floorArea: 582, price: 50300000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
units.push({
    code: 'HP7-31', zone: 'rung-phuong', x: 85.33, y: 58.49, status: 'available',
    type: 'Biệt thự Song lập', floors: 'Chưa có dữ liệu', orientation: 'Chưa có dữ liệu',
    landArea: 219, buildArea: 'Chưa có dữ liệu', floorArea: 219, price: 10900000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
units.push({
    code: 'HP8-31', zone: 'rung-phuong', x: 68.67, y: 17.81, status: 'available',
    type: 'Biệt thự Song lập', floors: 'Chưa có dữ liệu', orientation: 'Chưa có dữ liệu',
    landArea: 180, buildArea: 'Chưa có dữ liệu', floorArea: 180, price: 9800000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
units.push({
    code: 'HP8-33', zone: 'rung-phuong', x: 69.35, y: 17.13, status: 'available',
    type: 'Biệt thự Song lập', floors: 'Chưa có dữ liệu', orientation: 'Chưa có dữ liệu',
    landArea: 180, buildArea: 'Chưa có dữ liệu', floorArea: 180, price: 9800000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
units.push({
    code: 'B1-20', zone: 'retreat-forest', x: 62.82, y: 43.91, status: 'available',
    type: 'Dinh thự Rừng - Rẻ Quạt (Xẻ Khe)', floors: 'Chưa có dữ liệu', orientation: 'Đông Nam',
    landArea: 576.5, buildArea: '178', floorArea: 582, price: 56300000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
units.push({
    code: 'B10-29', zone: 'retreat-forest', x: 39.53, y: 35.16, status: 'available',
    type: 'Dinh thự Rừng - Rẻ Quạt (Xẻ Khe)', floors: 'Chưa có dữ liệu', orientation: 'Đông Bắc',
    landArea: 576.5, buildArea: '178', floorArea: 582, price: 47000000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
units.push({
    code: 'C1-15A', zone: 'retreat-forest', x: 67.4, y: 40.33, status: 'available',
    type: 'Villa Rừng ĐB Song lập hầm', floors: 'Chưa có dữ liệu', orientation: 'Chưa có dữ liệu',
    landArea: 232, buildArea: '104', floorArea: 367, price: 22100000000,
    frontage: 'Chưa có dữ liệu', floor1Height: 'Chưa có dữ liệu',
});
Object.assign(units.find((u) => u.code === 'HP7-31'), { phoiCanh: [{ src: 'images/rp-phoi-canh-1.jpg', label: 'Phối cảnh Vườn cộng đồng · Hoa Phượng 7' }] });
Object.assign(units.find((u) => u.code === 'QT-157'), { phoiCanh: [{ src: 'images/rp-phoi-canh-3.jpg', label: 'Phối cảnh Quảng Trường 1' }] });

Object.assign(units.find((u) => u.code === 'TN5-15A'), { poly: [[35.44, 22.96], [33.44, 23.03], [33.44, 24.12], [35.12, 24.05], [35.44, 24.08]] });
Object.assign(units.find((u) => u.code === 'QT-157'), { poly: [[36.0, 43.81], [35.8, 43.85], [35.78, 43.98], [35.68, 43.98], [35.66, 43.85], [35.32, 43.85], [35.36, 47.11], [36.04, 47.11]] });
Object.assign(units.find((u) => u.code === 'HP7-31'), { poly: [[86.0, 56.81], [85.08, 57.8], [85.12, 57.87], [85.08, 57.97], [85.02, 57.87], [85.08, 57.97], [85.0, 58.1], [84.94, 57.97], [83.98, 59.06], [84.16, 59.58], [84.3, 59.62], [84.24, 59.78], [84.44, 60.24], [86.48, 57.93], [86.4, 57.74], [86.34, 57.87], [86.26, 57.74], [86.32, 57.64], [86.36, 57.67], [86.34, 57.74], [86.36, 57.67]] });
Object.assign(units.find((u) => u.code === 'HP8-31'), { poly: [[68.68, 15.9], [68.34, 16.03], [68.32, 16.23], [68.24, 16.27], [68.2, 16.1], [67.84, 16.3], [68.42, 19.47], [69.2, 19.07], [69.2, 18.9]] });
Object.assign(units.find((u) => u.code === 'B-20'), { poly: [[58.3, 39.24], [58.02, 39.35], [58.02, 39.46], [57.82, 39.42], [57.72, 39.53], [57.68, 39.5], [57.54, 39.75], [57.58, 39.86], [57.5, 39.86], [57.44, 39.96], [57.36, 40.72], [57.4, 40.68], [57.42, 40.79], [57.36, 40.86], [57.38, 40.9], [57.32, 41.37], [57.34, 41.69], [57.3, 41.98], [57.46, 41.87], [57.98, 41.69], [57.96, 41.73], [57.94, 41.65], [57.98, 41.58], [58.12, 41.65], [58.64, 41.37], [58.4, 39.89], [58.4, 39.71]] });
Object.assign(units.find((u) => u.code === 'B1-21'), { poly: [[61.78, 44.32], [61.68, 44.46], [61.48, 45.18], [61.38, 45.86], [61.42, 46.04], [61.36, 46.12], [61.36, 46.94], [61.4, 47.37], [61.52, 47.99], [61.9, 47.7], [61.98, 47.52], [62.08, 47.55], [62.66, 47.05], [62.6, 46.69], [62.6, 46.37], [62.66, 46.08], [62.64, 46.01], [62.74, 45.65], [62.24, 44.93], [62.14, 44.89], [62.08, 44.71]] });
Object.assign(units.find((u) => u.code === 'B10-30'), { poly: [[38.38, 35.54], [38.24, 35.86], [38.04, 36.87], [38.08, 37.23], [38.02, 37.23], [38.0, 37.3], [38.04, 38.38], [38.12, 38.88], [38.24, 39.28], [39.32, 38.24], [39.26, 37.84], [39.26, 37.52], [39.2, 37.45], [39.24, 37.34], [39.28, 37.41], [39.3, 37.12], [39.38, 36.91], [39.38, 36.8]] });
Object.assign(units.find((u) => u.code === 'B1-20'), { poly: [[63.76, 42.84], [63.62, 42.77], [63.26, 42.77], [62.66, 43.02], [62.62, 43.17], [62.54, 43.13], [62.2, 43.49], [61.94, 43.88], [61.82, 44.17], [62.12, 44.53], [62.36, 44.93], [62.44, 44.96], [62.48, 45.11], [62.82, 45.54], [63.1, 45.11], [63.44, 45.0], [63.52, 45.04], [63.58, 44.82], [63.62, 44.39], [63.6, 44.21], [63.64, 44.17], [63.6, 44.06], [63.64, 44.03], [63.6, 43.96], [63.68, 43.78]] });
Object.assign(units.find((u) => u.code === 'B10-29'), { poly: [[40.32, 33.92], [39.84, 33.88], [39.26, 34.17], [39.28, 34.24], [39.24, 34.35], [39.14, 34.28], [39.14, 34.35], [39.08, 34.35], [38.7, 34.82], [38.42, 35.43], [38.44, 35.4], [38.8, 35.9], [38.92, 35.9], [39.0, 36.15], [39.44, 36.69], [39.68, 36.33], [39.68, 36.22], [39.74, 36.22], [39.74, 36.15], [39.8, 36.22], [39.94, 36.12], [40.16, 36.12]] });
Object.assign(units.find((u) => u.code === 'C1-15A'), { poly: [[67.88, 39.35], [67.62, 39.71], [67.58, 39.71], [67.46, 39.93], [67.42, 39.93], [67.4, 40.0], [67.2, 40.22], [66.88, 40.68], [67.02, 41.08], [67.04, 40.97], [67.08, 41.01], [67.1, 41.08], [67.06, 41.19], [67.22, 41.58], [67.3, 41.51], [67.38, 41.33], [67.48, 41.26], [67.62, 41.01], [67.6, 40.94], [67.66, 40.83], [67.68, 40.9], [67.86, 40.68], [67.84, 40.65], [67.9, 40.61], [68.02, 40.36], [68.06, 40.11], [68.02, 40.11], [68.0, 40.04], [68.02, 40.0], [68.06, 40.04], [68.04, 39.82], [68.06, 39.78], [67.94, 39.5], [67.94, 39.42]] });

Object.assign(units.find((u) => u.code === 'QT1-30'), { status: 'sold' });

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

const minimap = document.getElementById('minimap');
const minimapImg = document.getElementById('minimapImg');
const mmView = document.getElementById('mmView');
const MM_WIDTH = 160;

function updateMinimap() {
    const baseW = img.offsetWidth;
    const baseH = img.offsetHeight;
    if (!baseW) return;
    const mmH = MM_WIDTH * baseH / baseW;
    minimap.style.width = `${MM_WIDTH}px`;
    minimap.style.height = `${mmH}px`;
    const vw = viewer.clientWidth;
    const vh = viewer.clientHeight;
    const x0 = -tx / scale;
    const y0 = -ty / scale;
    const w = vw / scale;
    const h = vh / scale;
    mmView.style.left = `${(x0 / baseW) * MM_WIDTH}px`;
    mmView.style.top = `${(y0 / baseH) * mmH}px`;
    mmView.style.width = `${Math.min(1, w / baseW) * MM_WIDTH}px`;
    mmView.style.height = `${Math.min(1, h / baseH) * mmH}px`;
}

function render() {
    clampPosition();
    stage.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
    updateMinimap();
}

minimap.addEventListener('click', (e) => {
    const rect = minimap.getBoundingClientRect();
    const fx = (e.clientX - rect.left) / rect.width;
    const fy = (e.clientY - rect.top) / rect.height;
    const px = fx * img.offsetWidth;
    const py = fy * img.offsetHeight;
    tx = viewer.clientWidth / 2 - px * scale;
    ty = viewer.clientHeight / 2 - py * scale;
    render();
});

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
    if (e.target.closest('.unit, .lot-poly')) return;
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
    if (typeof n !== 'number') return n;
    return n.toLocaleString('vi-VN', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + ' m²';
}

const typeImages = {
    'Nhà phố Trung tâm': ['images/nha-pho-trung-tam-1.jpg', 'images/nha-pho-trung-tam-2.jpg'],
};

const typeLayouts = {
    'Nhà phố Trung tâm': [
        { src: 'images/nha-pho-trung-tam-tang1.jpg', label: 'Mặt bằng tầng 1' },
        { src: 'images/nha-pho-trung-tam-tang2.jpg', label: 'Mặt bằng tầng 2' },
        { src: 'images/nha-pho-trung-tam-tang3.jpg', label: 'Mặt bằng tầng 3' },
    ],
    'Nhà phố Vườn': [
        { src: 'images/nha-pho-vuon-tang1.jpg', label: 'Mặt bằng tầng 1' },
        { src: 'images/nha-pho-vuon-tang2.jpg', label: 'Mặt bằng tầng 2' },
        { src: 'images/nha-pho-vuon-tang3.jpg', label: 'Mặt bằng tầng 3' },
    ],
};

const typeVideos = {
    'Nhà phố Trung tâm': 'images/nha-pho-trung-tam-room-tour.mp4',
};

const giftByType = {
    'Nhà phố Trung tâm': 150000000,
    'Nhà phố Vườn': 50000000,
    'Biệt thự phố': 100000000,
};

const paymentMethods = [
    { id: 'tts95', label: 'TTS 95% (CK 15%)', rate: 0.15, schedule: 'Chiết khấu 15%. Kỳ đóng tiền chi tiết chưa có dữ liệu.' },
    { id: 'tts70', label: 'TTS 70% (CK 11%)', rate: 0.11, schedule: 'Chiết khấu 11%. Kỳ đóng tiền chi tiết chưa có dữ liệu.' },
    { id: 'ttc', label: 'TT chuẩn (CK 2%)', rate: 0.02, schedule: 'Chiết khấu 2%. Kỳ đóng tiền chi tiết chưa có dữ liệu.' },
    { id: 'htls', label: 'Vay NH: HTLS + ân hạn gốc 30 tháng', rate: 0, schedule: 'Không chiết khấu. Ân hạn gốc 30 tháng, kỳ đóng tiền chi tiết chưa có dữ liệu.' },
];

const addOns = [
    { id: 'open', label: 'Giao dịch trong ngày mở bán', rate: 0.01 },
    { id: 'loyal', label: 'Ưu đãi thành viên thân thiết', rate: 0.005 },
    { id: 'bank', label: 'Không nhận bảo lãnh ngân hàng', rate: 0.005 },
];

function pct(r) {
    return (r * 100).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + '%';
}

function setActiveLot(code) {
    document.querySelectorAll('.lot-label, .lot-poly').forEach((el) => {
        el.classList.toggle('active', el.dataset.code === code);
    });
}

const zonePolicy = {
    'rung-hong': {
        title: 'Chính sách bán hàng Rừng Hồng',
        items: [
            'Vay ngân hàng: thanh toán 10% đến khi nhận nhà; HTLS + ân hạn gốc 30 tháng, không muộn hơn 31/07/2029.',
            'TTS 95%: chiết khấu 15%, thanh toán trong 15 ngày từ ký HĐMB, không muộn hơn 15/01/2027.',
            'TTS 70%: chiết khấu 11%, thanh toán trong 15 ngày từ ký HĐMB, không muộn hơn 15/01/2027.',
            'TT chuẩn: chiết khấu 2%.',
            'Ưu đãi đặc biệt: 0,5% (KH đã sở hữu BĐS NSL Ecopark) và 0,5% (miễn trừ bảo lãnh NH).',
            'Quà tặng đặc quyền (ký TTĐC trong tháng 12/2026): Nhà phố Vườn 50 triệu, Biệt thự phố 100 triệu, Nhà phố Trung tâm 150 triệu, Nhà phố đại lộ 200 triệu, Biệt thự Quảng Trường 300 triệu.',
        ],
        poster: 'images/policy-rung-hong.jpg',
    },
    'retreat-forest': {
        title: 'Chính sách bán hàng phân khu thấp tầng (áp dụng từ 01/11/2026)',
        items: [
            'Thanh toán theo tiến độ: 5% gồm cọc, trong 7 ngày từ TTĐC; 10% trong 30 ngày từ ký HĐMB; 10%/đợt từ 20/03/2027 đến 20/05/2027; 5%/đợt (7 đợt) từ 20/07/2027 đến 20/07/2028; 25% bàn giao dự kiến 09/2028; 5% khi nhận GCN.',
            'Tiền đặt cọc: 500 triệu/căn đối với Retreat Island và Retreat Forest.',
            'Vay ngân hàng: thanh toán 15% đến khi nhận nhà; hỗ trợ vay đến 70% giá trị sản phẩm; miễn lãi và gốc 24 tháng (không muộn hơn 28/02/2029).',
            'Chiết khấu: TT chuẩn 2%; TT sớm 70% 9%; TT sớm 95% 12%; ưu đãi KH thân thiết 0,5%; không nhận bảo lãnh NH 0,5%.',
        ],
        poster: 'images/policy-phan-khu-thap-tang.jpg',
    },
};

// Lịch thanh toán Rừng Hồng, tính theo giá sau chiết khấu (F) theo đúng tỷ lệ trên poster
function rhScheduleLines(id, F) {
    // Mốc theo phiếu tính giá: tiền cọc 200 triệu nằm trong đợt 10% đầu tiên (7 ngày từ ký TTĐC).
    const row = (t, d, p, a = null) => ({ t, d, p, a: a != null ? a : (p != null ? F * p : null) });
    const first = [
        row('Đặt cọc', '16/12/2026', null, 200000000),
        row('Thanh toán trong 7 ngày từ ký TTĐC (cùng ngày ký HĐMB dự kiến)', '23/12/2026', 0.10, F * 0.10 - 200000000),
    ];
    const plans = {
        ttc: [
            ...first,
            row('Đợt 1', '20/03/2027', 0.10),
            row('Đợt 2', '20/06/2027', 0.10),
            row('Đợt 3', '20/09/2027', 0.10),
            row('Đợt 4', '20/12/2027', 0.10),
            row('Đợt 5', '20/03/2028', 0.10),
            row('Đợt 6', '20/06/2028', 0.05),
            row('Đợt 7', '20/09/2028', 0.05),
            row('Thanh toán khi bàn giao (theo thông báo CĐT)', '12/2028', 0.25),
            row('Thanh toán khi nhận Giấy chứng nhận quyền sở hữu', 'Theo thông báo nhận GCN', 0.05),
        ],
        tts95: [
            ...first,
            row('Thanh toán không muộn hơn ngày', '07/01/2027', 0.85),
            row('Thanh toán khi nhận Giấy chứng nhận quyền sở hữu', 'Theo thông báo nhận GCN', 0.05),
        ],
        tts70: [
            ...first,
            row('Thanh toán không muộn hơn ngày', '07/01/2027', 0.60),
            row('Thanh toán khi bàn giao (theo thông báo CĐT)', '12/2028', 0.25),
            row('Thanh toán khi nhận Giấy chứng nhận quyền sở hữu', 'Theo thông báo nhận GCN', 0.05),
        ],
        htls: [
            ...first,
            row('Ngân hàng giải ngân (trong 30 ngày từ ký HĐMB)', '22/01/2027', 0.40),
            row('Khách hàng thanh toán khi bàn giao', '12/2028', 0.15),
            row('Ngân hàng giải ngân khi bàn giao', '12/2028', 0.30),
            row('Thanh toán khi nhận Giấy chứng nhận quyền sở hữu', 'Theo thông báo nhận GCN', 0.05),
        ],
    };
    return plans[id] || [];
}

function renderTimeline(lines) {
    const items = lines.map((l) => (typeof l === 'string' ? { t: l, p: null } : l));
    return `<div class="tl">${items.map((it, i) => `
        <div class="tl-item">
            <span class="tl-dot">${i + 1}</span>
            <div class="tl-text">${it.t}</div>
            <div class="tl-meta">
                ${it.d ? `<span class="tl-date">📅 ${it.d}</span>` : ''}
                ${it.a ? `<span class="tl-amt"><strong>${fmtBillion(it.a)}</strong> <small>(${fmtVnd(it.a)})</small></span>` : ''}
            </div>
            ${it.p ? `<div class="tl-bar"><i style="width:${Math.min(100, it.p * 100)}%"></i></div><div class="tl-pct">${(it.p * 100).toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%</div>` : ''}
        </div>`).join('')}</div>`;
}

function panelRows(unitInfo) {
    return [...unitInfo.querySelectorAll('.info-tile')].map((t) => [
        t.querySelector('.it-k').innerText.trim(), t.querySelector('.it-v').innerText.trim(),
    ]);
}

function selectedInfo(unitInfo) {
    const pay = unitInfo.querySelector('input[name="pay"]:checked');
    const payLabel = pay ? pay.closest('label').innerText.trim() : '';
    const final = unitInfo.querySelector('.summary tr.final td');
    const schedule = [...unitInfo.querySelectorAll('.schedule .tl-text')].map((el) => el.innerText.trim());
    return { payLabel, finalText: final ? final.innerText.trim() : '', schedule };
}

function buildZaloMessage(u, unitInfo) {
    const info = selectedInfo(unitInfo);
    const lines = [
        `Eco Retreat - Căn ${u.code}`,
        ...panelRows(unitInfo).filter(([k]) => !k.startsWith('Chọn') && !k.startsWith('Phương thức')).map(([k, v]) => `${k}: ${v}`),
    ];
    if (info.payLabel) {
        lines.push('', `Phương án: ${info.payLabel}`);
        if (info.finalText) lines.push(`Giá thanh toán dự kiến: ${info.finalText}`);
    }
    if (info.schedule.length) {
        lines.push('', 'Lịch thanh toán:', ...info.schedule.map((t) => `- ${t}`));
    }
    lines.push('', 'Liên hệ để được tư vấn chi tiết.');
    return lines.join('\n');
}

const SALES_CONTACT = { name: 'THI ECO', phone: '0911693736' };

function finalPriceOf(u, m) {
    return (u.officialFinal && u.officialFinal[m.id] != null) ? u.officialFinal[m.id] : u.price * (1 - m.rate);
}

function scheduleOf(u, m) {
    return (u.schedules && u.schedules[m.id]) ? u.schedules[m.id]
        : (u.officialFinal ? [] : rhScheduleLines(m.id, finalPriceOf(u, m)));
}

function buildQuoteSheetHtml(u) {
    const methods = u.methods || paymentMethods;
    const info = [
        ['Mã căn', u.code], ['Loại sản phẩm', u.type], ['Số tầng', u.floors], ['Hướng', u.orientation],
        ['Diện tích đất', fmtM2(u.landArea)], ['Diện tích xây dựng', fmtM2(u.buildArea)],
        ['Tổng diện tích sàn', fmtM2(u.floorArea)], ['Mặt ngang', u.frontage], ['Chiều cao tầng 1', u.floor1Height],
    ];
    const today = new Date().toLocaleDateString('vi-VN');
    const compare = methods.map((m) => {
        const f = finalPriceOf(u, m);
        return `<tr><td>${m.label}</td><td class="num"><strong>${fmtBillion(f)}</strong><div class="qs-price-bar"><i style="width:${Math.min(100, (f / u.price) * 100).toFixed(1)}%"></i></div></td><td class="num">${fmtVnd(f)}</td><td class="num">${(f / u.landArea / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} tr/m²</td></tr>`;
    }).join('');
    const schedules = methods.map((m) => {
        const lines = scheduleOf(u, m);
        return `<div class="qs-sch"><h3>${m.label}</h3>${lines.length
            ? renderTimeline(lines)
            : '<p>Lịch thanh toán chưa có dữ liệu.</p>'}</div>`;
    }).join('');
    return `
        <div class="qs-head"><div><div class="qs-brand">Liên hệ THI ECO · 0911 693 736</div><h2>Phiếu tính giá ${u.code}</h2><div class="qs-draft">BẢNG GIÁ TẠM TÍNH</div></div><div class="qs-date">Ngày ${today}</div></div>
        <h3>Thông tin căn</h3>
        <table class="qs-table qs-info">${info.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table>
        <h3>So sánh các phương án thanh toán</h3>
        <div class="qs-wrap"><table class="qs-table"><thead><tr><th>Phương án</th><th class="num">Tổng giá (gồm VAT, KPBT)</th><th class="num">Giá (đồng)</th><th class="num">Đơn giá đất</th></tr></thead>
        <tbody><tr><td>Giá gốc</td><td class="num">${fmtBillion(u.price)}</td><td class="num">${fmtVnd(u.price)}</td><td class="num">${(u.price / u.landArea / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} tr/m²</td></tr>${compare}</tbody></table></div>
        <h3>Lịch thanh toán theo từng phương án</h3>
        ${schedules}
        <p class="qs-foot">Phiếu tính giá mang tính tạm tính, có thể thay đổi theo chính sách bán hàng tại thời điểm ký hợp đồng.</p><div class="qs-contact">Liên hệ: <strong>${SALES_CONTACT.name}</strong> · ${SALES_CONTACT.phone}</div>`;
}

function openQuoteSheet(u) {
    let overlay = document.getElementById('quoteSheet');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'quoteSheet';
        overlay.className = 'qs-overlay';
        overlay.innerHTML = `<div class="qs-bar"><button type="button" class="qs-close">Đóng</button></div><div class="qs-scroll"><div class="qs-paper" id="qsPaper"></div><div class="qs-actions"><button type="button" class="pill-btn qs-pdf">Xuất PDF</button></div></div>`;
        document.body.appendChild(overlay);
        overlay.querySelector('.qs-close').addEventListener('click', () => { overlay.hidden = true; document.body.classList.remove('qs-open'); });
        overlay.querySelector('.qs-pdf').addEventListener('click', () => window.print());
    }
    overlay.querySelector('#qsPaper').innerHTML = buildQuoteSheetHtml(u);
    overlay.querySelector('#qsPaper').classList.add('qs-watermarked');
    overlay.hidden = false;
    document.body.classList.add('qs-open');
    overlay.scrollTop = 0;
}

function showUnit(u) {
    setActiveLot(u.code);
    const pricePerM2 = Math.round(u.price / u.landArea);
    const gift = u.gift !== undefined ? u.gift : (giftByType[u.type] || 0);
    const methods = u.methods || paymentMethods;
    const hasDiscount = Boolean(u.officialFinal) || (u.zone || 'rung-hong') === 'rung-hong';
    const addonsList = u.addOns || addOns;
    const infoRows = [
        ['Loại sản phẩm', u.type],
        ['Số tầng', u.floors],
        ['Hướng', u.orientation],
        ['Diện tích đất', fmtM2(u.landArea)],
        ['Diện tích xây dựng', fmtM2(u.buildArea)],
        ['Tổng diện tích sàn', fmtM2(u.floorArea)],
        ['Mặt ngang', u.frontage],
        ['Chiều cao tầng 1', u.floor1Height],
        ['Đơn giá đất / m²', fmtVnd(pricePerM2)],
        ['Giá bán gốc (gồm VAT, KPBT)', `${fmtBillion(u.price)} (${fmtVnd(u.price)})`],
    ].map(([k, v]) => `<div class="info-tile"><span class="it-k">${k}</span><strong class="it-v">${v}</strong></div>`).join('');

    const methodsHtml = methods.map((m) =>
        `<label class="opt"><input type="radio" name="pay" value="${m.id}"> ${m.label}</label>`
    ).join('');
    const addOnsHtml = u.officialFinal ? '' : addonsList.map((a) =>
        `<label class="opt"><input type="checkbox" name="addon" value="${a.id}"> ${a.label} (${pct(a.rate)})</label>`
    ).join('')
        + (gift ? `<label class="opt"><input type="checkbox" name="addon" value="gift"> Quà tặng: trừ thẳng ${fmtBillion(gift)} vào giá bán</label>` : '');

    const typeImgs = typeImages[u.type] || [];
    const layouts = typeLayouts[u.type] || [];
    const videos = [...[u.video || []].flat(), typeVideos[u.type]].filter(Boolean);
    const mediaItems = [
        ...(u.poster ? [`<figure class="m-item"><img src="${u.poster}" alt="Poster căn ${u.code}" loading="lazy"></figure>`] : []),
        ...(u.phoiCanh || []).map((p) => `<figure class="m-item pc-item"><img src="${p.src}" alt="${p.label}" loading="lazy"><div class="pc-card"><div class="pc-code">${u.code}</div><div class="pc-price">${fmtBillion(u.price)}</div><div class="pc-meta">${u.landArea ? `Lô ${u.landArea} m²` : ''}${u.orientation && u.orientation !== 'Chưa có dữ liệu' ? ` · ${u.orientation}` : ''}</div></div><figcaption>${p.label}</figcaption></figure>`),
        ...videos.map((v) => `<video class="m-item" src="${v}" controls playsinline preload="metadata"></video>`),
        ...typeImgs.map((src) => `<figure class="m-item"><img src="${src}" alt="${u.type}" loading="lazy"></figure>`),
        ...layouts.map((l) => `<figure class="m-item"><img src="${l.src}" alt="${l.label}" loading="lazy"><figcaption>${l.label}</figcaption></figure>`),
    ];
    const mediaHtml = mediaItems.length
        ? `<div class="media-wrap"><button type="button" class="m-nav m-prev" aria-label="Ảnh trước">‹</button><div class="media-strip" aria-label="Hình ảnh và video căn">${mediaItems.join('')}</div><button type="button" class="m-nav m-next" aria-label="Ảnh sau">›</button></div>`
        : '';

    const finalOf = (m) => (u.officialFinal && u.officialFinal[m.id] != null) ? u.officialFinal[m.id] : u.price * (1 - m.rate);
    const priceLines = [
        ['Giá gốc (gồm VAT, KPBT)', fmtBillion(u.price)],
        ...methods.map((m) => [m.label, fmtBillion(finalOf(m))]),
        ...(u.floorArea ? [['Đơn giá sàn XD', `${(u.price / u.floorArea / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} tr/m²`]] : []),
    ];
    const priceHtml = `<div class="price-list"><h4>Giá tạm tính</h4>${priceLines.map(([k, v]) => `<div class="pl-row"><span>${k}</span><strong>${v}</strong></div>`).join('')}<p class="pl-note">Ghi chú: gồm VAT, KPBT. Giá chỉ mang tính tạm tính, theo phương án chọn bên dưới.</p></div>`;
    unitInfo.classList.toggle('has-bg', Boolean(u.poster));
    unitInfo.style.setProperty('--unit-bg', u.poster ? `url("${u.poster}")` : 'none');
    unitInfo.innerHTML = `
        <div class="unit-info-head">
            <strong>${u.code}</strong>
            <button class="unit-info-close" aria-label="Đóng">×</button>
        </div>
        ${mediaHtml}
        <div class="info-grid">${infoRows}</div>
        ${priceHtml}
        <div class="contact-row">
            <p class="contact-line">Liên hệ ${SALES_CONTACT.name}</p>
            <a class="contact-btn zalo" href="https://zalo.me/${SALES_CONTACT.phone}" target="_blank" rel="noopener">Nhắn Zalo ngay</a>
        </div>
        ${hasDiscount ? `<h4>Chọn chiết khấu</h4>
        <fieldset class="opts"><legend>Phương thức thanh toán (chọn 1)</legend>${methodsHtml}</fieldset>
        <fieldset class="opts"><legend>Ưu đãi cộng thêm (tick nhiều)</legend>${addOnsHtml}</fieldset>
        <div class="summary"></div>
        <div class="schedule"></div>` : '<p class="note">Chiết khấu và chính sách bán hàng của khu này chưa có dữ liệu.</p>'}
        <div class="share-row">
            <button type="button" class="pill-btn copy-text">Sao chép tin nhắn Zalo</button>
            <button type="button" class="pill-btn quote-sheet-btn">Phiếu tính giá</button>
            <span class="copy-msg" aria-live="polite"></span>
        </div>
    `;
    unitInfo.hidden = false;
    unitInfo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    unitInfo.querySelector('.unit-info-close').addEventListener('click', () => { unitInfo.hidden = true; });

    const summary = unitInfo.querySelector('.summary');
    const strip = unitInfo.querySelector('.media-strip');
    if (strip) {
        const step = () => strip.clientWidth;
        unitInfo.querySelector('.m-prev').addEventListener('click', () => strip.scrollBy({ left: -step(), behavior: 'smooth' }));
        unitInfo.querySelector('.m-next').addEventListener('click', () => strip.scrollBy({ left: step(), behavior: 'smooth' }));
    }
    unitInfo.querySelector('.quote-sheet-btn').addEventListener('click', () => openQuoteSheet(u));
    const copyMsg = unitInfo.querySelector('.copy-msg');
    const flash = (t) => { copyMsg.textContent = t; setTimeout(() => { copyMsg.textContent = ''; }, 2500); };

    unitInfo.querySelector('.copy-text').addEventListener('click', async () => {
        const text = buildZaloMessage(u, unitInfo);
        try {
            await navigator.clipboard.writeText(text);
            flash('Đã sao chép tin nhắn.');
        } catch (e) {
            flash('Không sao chép được. Hãy chọn và copy thủ công.');
        }
    });
    const schedule = unitInfo.querySelector('.schedule');

    function recalc() {
        const picked = unitInfo.querySelector('input[name="pay"]:checked');
        const method = picked ? methods.find((m) => m.id === picked.value) : null;
        const checked = [...unitInfo.querySelectorAll('input[name="addon"]:checked')].map((el) => el.value);
        const addonRate = checked
            .filter((v) => v !== 'gift')
            .map((v) => addonsList.find((a) => a.id === v).rate)
            .reduce((x, y) => x + y, 0);
        const giftOn = gift && checked.includes('gift');
        const methodRate = method ? method.rate : 0;
        const official = u.officialFinal && method ? u.officialFinal[method.id] : null;
        const discount = official ? u.price - official : u.price * (methodRate + addonRate);
        const afterDiscount = official ? official : u.price - discount;
        const giftAmount = official ? 0 : (giftOn ? gift : 0);
        const finalPrice = official ? official : afterDiscount - giftAmount;

        summary.innerHTML = `
            <table>
                <tr><th>Tổng chiết khấu đã chọn (${pct(methodRate + addonRate)})</th><td>${fmtBillion(discount)}</td></tr>
                <tr><th>Giá sau chiết khấu</th><td>${fmtBillion(afterDiscount)}</td></tr>
                ${official ? `<tr><th>Đã gồm quà tặng ${fmtBillion(gift)} và ưu đãi theo phiếu tính giá</th><td>—</td></tr>` : `<tr><th>Quà tặng trừ thẳng vào giá${gift ? '' : ' (chưa có dữ liệu)'}</th><td>${giftOn ? '−' + fmtBillion(giftAmount) : (gift ? 'Không chọn' : '—')}</td></tr>`}
                <tr class="final"><th>Giá thanh toán dự kiến</th><td>${fmtBillion(finalPrice)}</td></tr>
            </table>
            <p class="note">${u.officialFinal ? 'Giá theo phiếu tính giá B-15A (PTG).' : 'Các mức chiết khấu được cộng dồn trên giá gốc. Cách tính cộng dồn chưa được xác nhận.'}</p>`;

        schedule.innerHTML = method
            ? `<h4>Lịch thanh toán: ${method.label}</h4>${(() => { const lines = u.schedules && u.schedules[method.id] ? u.schedules[method.id] : (u.officialFinal ? [] : rhScheduleLines(method.id, finalPrice)); return lines.length ? renderTimeline(lines) : `<p>${method.schedule}</p>`; })()}`
            : '<p class="note">Chọn phương thức thanh toán để xem lịch thanh toán.</p>';
    }

    if (hasDiscount) {
        unitInfo.querySelectorAll('input').forEach((el) => el.addEventListener('change', recalc));
        recalc();
    }
}

function renderUnitList(zoneUnits) {
    const list = document.getElementById('unitList');
    list.innerHTML = zoneUnits.length ? zoneUnits.map((u, i) =>
        `<button class="unit-row${u.status === 'sold' ? ' sold' : ''}" data-i="${i}"><span class="ur-code">${u.code}${u.status === 'sold' ? ' <em class="ur-sold">ĐÃ BÁN</em>' : ''}</span><span class="ur-type">${u.type}</span><span class="ur-price">${fmtBillion(u.price)}</span></button>`
    ).join('') : '<p class="note">Khu này chưa có căn trong giỏ hàng.</p>';
    list.querySelectorAll('.unit-row').forEach((btn) => {
        btn.addEventListener('click', () => showUnit(zoneUnits[Number(btn.dataset.i)]));
    });
}

function renderUnits(zone = 'rung-hong') {
    unitsLayer.innerHTML = '';
    unitInfo.hidden = true;
    const zoneUnits = units.filter((u) => (u.zone || 'rung-hong') === zone);
    renderUnitList(zoneUnits);

    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'lot-svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    zoneUnits.forEach((u) => {
        if (!u.poly) return;
        const poly = document.createElementNS(NS, 'polygon');
        poly.setAttribute('points', u.poly.map((pt) => pt.join(',')).join(' '));
        poly.setAttribute('class', `lot-poly ${u.status || 'available'}`);
        poly.dataset.code = u.code;
        poly.addEventListener('click', (e) => { e.stopPropagation(); showUnit(u); });
        svg.appendChild(poly);
    });
    unitsLayer.appendChild(svg);

    zoneUnits.filter((u) => u.poly || u.x !== undefined).forEach((u) => {
        const cx = u.poly ? u.poly.reduce((a, pt) => a + pt[0], 0) / u.poly.length : u.x;
        const cy = u.poly ? u.poly.reduce((a, pt) => a + pt[1], 0) / u.poly.length : u.y;
        const el = document.createElement('div');
        el.className = `unit lot-label ${u.status || 'available'}`;
        el.dataset.code = u.code;
        el.style.left = `${cx}%`;
        el.style.top = `${cy}%`;
        el.innerHTML = `<span class="lc">${u.code}</span><span class="lp">${fmtBillion(u.price)}</span><span class="gdot"></span>`;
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
        minimapImg.src = plan.src;
        renderUnits(btn.dataset.zone);
    });
});

function init() {
    if (img.complete) fitToViewer();
    else img.addEventListener('load', fitToViewer);
    renderUnits();
}

window.addEventListener('resize', fitToViewer);
init();
