// Bước 4: Tải dữ liệu và khởi chạy biểu đồ
d3.csv("data/Ex6_TVdata.csv", d => {
    // Chuyển đổi các cột số từ string sang number
    return {
        brand: d.brand,
        model: d.model,
        screenTech: d.screenTech,
        screenSize: +d.screenSize,
        energyConsumption: +d.energyConsumption,
        star: +d.star
    };
}).then(data => {
    console.log("Data loaded:", data);
    
    // Gọi hàm vẽ biểu đồ ban đầu (từ histogram.js)
    drawHistogram(data);
    
    // Gọi hàm tạo các nút lọc (từ interactions.js)
    setupFilters(data);

    // Thêm các hàm cho scatterplot và tooltip
    drawScatterplot(data);
    createTooltip();
    handleMouseEvents();

}).catch(error => {
    console.error("Error loading the data:", error);
});