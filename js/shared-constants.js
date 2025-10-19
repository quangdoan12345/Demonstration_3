// Bước 5: Thiết lập các hằng số dùng chung
const margin = { top: 20, right: 30, bottom: 50, left: 60 };
const width = 800 - margin.left - margin.right;
const height = 400 - margin.top - margin.bottom;

const bodyBackgroundColor = '#ffffff';

const colors = {
    LCD: '#1f77b4',
    LED: '#ff7f0e',
    OLED: '#2ca02c'
};

// Bước 6.2: Thiết lập bộ tạo bin (d3.bin)
const binGenerator = d3.bin()
    .value(d => d.energyConsumption)
    .domain([0, 1800])
    .thresholds(d3.range(0, 1801, 200)); //Cach cot cach nhau 200 don vi

// Bước 7.2: Dữ liệu để tạo các nút lọc
const filters_screen = [
    { id: 'all', label: 'All', isActive: true },
    { id: 'LCD', label: 'LCD', isActive: false },
    { id: 'LED', label: 'LED', isActive: false },
    { id: 'OLED', label: 'OLED', isActive: false }
];

// Dữ liệu MỚI để tạo các nút lọc kích thước
const filters_size = [
    { id: 'all', label: 'All Sizes', isActive: true },
    { id: 24, label: '24"', isActive: false },
    { id: 32, label: '32"', isActive: false },
    { id: 55, label: '55"', isActive: false },
    { id: 65, label: '65"', isActive: false },
    { id: 98, label: '98"', isActive: false }
];

const scatterplotMargin = { top: 20, right: 150, bottom: 50, left: 60 };
const scatterplotWidth = 800 - scatterplotMargin.left - scatterplotMargin.right;
const scatterplotHeight = 400 - scatterplotMargin.top - scatterplotMargin.bottom;

// Các biến này được khai báo bằng 'let' để có thể gán giá trị sau trong các hàm khác
let innerChartS, xScaleS, yScaleS;

// Hằng số cho Tooltip
const tooltipWidth = 150;
const tooltipHeight = 40;

// Thang màu cho Scatterplot
const colorScaleS = d3.scaleOrdinal();