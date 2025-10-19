// js/histogram.js

function drawHistogram(data) {
    // Bước 6.1: Thiết lập khu vực biểu đồ
    const svg = d3.select("#chart")
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom);

    const innerChart = svg.append("g")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

    // Bước 6.2: Tạo bins từ dữ liệu ban đầu
    const bins = binGenerator(data);

    // Bước 6.3: Gán giá trị cho các thang đo (scales) DÙNG CHUNG
    // Chúng ta sử dụng xScaleH và yScaleH đã được khai báo trong shared-constants.js
    
    // Cố định domain của trục X để nó không thay đổi khi lọc
    xScaleH = d3.scaleLinear()
        .domain([0, 1800]) // Khớp với domain của binGenerator
        .range([0, width]);

    yScaleH = d3.scaleLinear()
        .domain([0, d3.max(bins, d => d.length)])
        .nice()
        .range([height, 0]);

    // Bước 6.4: Vẽ các thanh của histogram
    innerChart.selectAll("rect")
        .data(bins)
        .join("rect")
        .attr("class", "bar") // Class này sẽ được dùng để chọn và cập nhật
        .attr("x", d => xScaleH(d.x0) + 1)
        .attr("width", d => Math.max(0, xScaleH(d.x1) - xScaleH(d.x0) - 2))
        .attr("y", d => yScaleH(d.length))
        .attr("height", d => height - yScaleH(d.length))
        .style("fill", "#69b3a2");

    // Bước 6.5: Thêm trục X (trục dưới) với ID riêng
    const bottomAxis = d3.axisBottom(xScaleH);
    innerChart.append("g")
        .attr("id", "bottom-axis-h") // Đặt ID riêng để không xung đột
        .attr("transform", `translate(0, ${height})`)
        .call(bottomAxis);

    svg.append("text")
        .attr("class", "axis-label")
        .attr("x", margin.left + width / 2)
        .attr("y", height + margin.top + 40)
        .text("Labelled Energy Consumption (kWh/year)");

    // Bước 6.6: Thêm trục Y (trục trái) với ID riêng
    const leftAxis = d3.axisLeft(yScaleH);
    innerChart.append("g")
        .attr("id", "left-axis-h") // ✅ Đặt ID riêng để không xung đột
        .call(leftAxis);
        
    svg.append("text")
        .attr("class", "axis-label")
        .attr("transform", "rotate(-90)")
        .attr("x", -(margin.top + height / 2))
        .attr("y", 15)
        .text("Frequency (Count of TV Models)");
}