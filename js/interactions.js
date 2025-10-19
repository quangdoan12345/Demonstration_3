function setupFilters(fullData) {
    const techFilterContainer = d3.select("#filters");
    const sizeFilterContainer = d3.select("#filters-size");

    // --- Hàm trung tâm để áp dụng tất cả các bộ lọc ---
    function applyAllFilters() {
        // Tìm bộ lọc active hiện tại
        const activeTech = filters_screen.find(f => f.isActive).id;
        const activeSize = filters_size.find(f => f.isActive).id;

        // Bắt đầu với toàn bộ dữ liệu
        let filteredData = fullData;

        // Áp dụng bộ lọc công nghệ
        if (activeTech !== 'all') {
            filteredData = filteredData.filter(d => d.screenTech === activeTech);
        }

        // Áp dụng bộ lọc kích thước trên dữ liệu đã lọc ở trên
        if (activeSize !== 'all') {
            filteredData = filteredData.filter(d => d.screenSize === activeSize);
        }

        // Gọi hàm cập nhật histogram với dữ liệu cuối cùng
        updateHistogram(filteredData);
    }

    // --- Tạo các nút lọc công nghệ màn hình ---
    techFilterContainer.selectAll("button")
        .data(filters_screen)
        .join("button")
        .attr("class", "filter-button")
        .classed("active", d => d.isActive)
        .text(d => d.label)
        .on("click", (event, d) => {
            filters_screen.forEach(f => f.isActive = (f.id === d.id));
            techFilterContainer.selectAll("button").classed("active", f => f.isActive);
            applyAllFilters();
        });
    
    // --- Tạo các nút lọc kích thước màn hình ---
    sizeFilterContainer.selectAll("button")
        .data(filters_size)
        .join("button")
        .attr("class", "filter-button")
        .classed("active", d => d.isActive)
        .text(d => d.label)
        .on("click", (event, d) => {
            filters_size.forEach(f => f.isActive = (f.id === d.id));
            sizeFilterContainer.selectAll("button").classed("active", f => f.isActive);
            applyAllFilters();
        });

    // --- Hàm cập nhật histogram (được đơn giản hóa) ---
    function updateHistogram(data) {
        const updatedBins = binGenerator(data);

        // ✅ Chỉ cập nhật lại domain cho thang đo Y (yScaleH) dùng chung
        yScaleH.domain([0, d3.max(updatedBins, d => d.length)]).nice();
        
        // Chọn và cập nhật giao diện của trục Y bằng ID cụ thể
        d3.select("#left-axis-h") 
            .transition()
            .duration(500)
            .call(d3.axisLeft(yScaleH));
        
        const innerChart = d3.select("#chart").select("g");

        // Cập nhật các thanh (rect)
        innerChart.selectAll("rect.bar") // Chọn các thanh của histogram
            .data(updatedBins)
            .join("rect")
            .attr("class", "bar")
            .style("fill", "#69b3a2")
            .transition()
            .duration(1000)
            // Sử dụng lại thang đo xScaleH đã được cố định, không tạo mới
            .attr("x", d => xScaleH(d.x0) + 1)
            .attr("width", d => Math.max(0, xScaleH(d.x1) - xScaleH(d.x0) - 2))
            // Sử dụng thang đo yScaleH đã được cập nhật
            .attr("y", d => yScaleH(d.length))
            .attr("height", d => height - yScaleH(d.length));
    }    
}

function createTooltip() {
    const tooltip = innerChartS.append("g")
        .attr("class", "tooltip")
        .style("opacity", 0) // Ban đầu ẩn tooltip
        .style("pointer-events", "none"); // Để tooltip không cản trở các sự kiện chuột khác

    // Bước 3.3: Thêm hình chữ nhật nền cho tooltip
    tooltip.append("rect")
        .attr("width", tooltipWidth)
        .attr("height", tooltipHeight)
        .attr("fill", "#333")
        .attr("rx", 5) // Bo tròn các góc
        .style("opacity", 0.8);

    // Bước 3.4: Thêm phần văn bản cho tooltip
    tooltip.append("text")
        .attr("x", tooltipWidth / 2)
        .attr("y", tooltipHeight / 2)
        .attr("text-anchor", "middle")
        .attr("alignment-baseline", "middle")
        .style("fill", "white")
        .style("font-size", "12px");
}

// Bước 3.5: Hàm xử lý các sự kiện chuột
function handleMouseEvents() {
    // Bước 3.6: Chọn tất cả các điểm tròn
    const circles = innerChartS.selectAll("circle");

    // Bước 3.7: Gắn các sự kiện
    circles.on("mouseenter", (event, d) => {
        // 'event' là thông tin sự kiện, 'd' là dữ liệu của điểm tròn được trỏ vào
        console.log("Mouse entered circle. Data:", d);

        // Bước 3.8: Phản ứng khi chuột trỏ vào
        const tooltip = innerChartS.select(".tooltip");
        const xPos = xScaleS(d.star);
        const yPos = yScaleS(d.energyConsumption);

        // Cập nhật nội dung tooltip
        tooltip.select("text")
            .text(`Screen Size: ${d.screenSize}"`);

        // Di chuyển tooltip đến vị trí của điểm tròn và hiện nó ra
        tooltip
            .attr("transform", `translate(${xPos + 10}, ${yPos - tooltipHeight - 5})`)
            .transition()
            .duration(200)
            .style("opacity", 1);

    }).on("mouseleave", () => {
        // Phản ứng khi chuột rời đi
        innerChartS.select(".tooltip")
            .transition()
            .duration(200)
            .style("opacity", 0); // Ẩn tooltip đi
    });
}