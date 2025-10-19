// Bước 2.1: Thiết lập hàm
function drawScatterplot(data) {

    // Lọc ra các TV có dữ liệu hợp lệ
    const validData = data.filter(d => d.energyConsumption > 0 && d.star > 0);

    // Bước 2.2: Thiết lập khu vực biểu đồ
    const svg = d3.select("#scatterplot-container")
        .append("svg")
        .attr("width", scatterplotWidth + scatterplotMargin.left + scatterplotMargin.right)
        .attr("height", scatterplotHeight + scatterplotMargin.top + scatterplotMargin.bottom);

    // Gán giá trị cho biến innerChartS đã được khai báo trong shared-constants.js
    innerChartS = svg.append("g")
        .attr("transform", `translate(${scatterplotMargin.left}, ${scatterplotMargin.top})`);

    // Bước 2.3: Thiết lập thang đo X và Y
    xScaleS = d3.scaleLinear()
        .domain([0, d3.max(validData, d => d.star)])
        .nice()
        .range([0, scatterplotWidth]);

    yScaleS = d3.scaleLinear()
        .domain([0, d3.max(validData, d => d.energyConsumption)])
        .nice()
        .range([scatterplotHeight, 0]);

    // Bước 2.4: Thiết lập thang màu
    // Lấy các loại công nghệ màn hình duy nhất từ dữ liệu
    const screenTechs = [...new Set(validData.map(d => d.screenTech))];
    colorScaleS
        .domain(screenTechs)
        .range(d3.schemeSet2); // Sử dụng một bảng màu có sẵn của D3

    // Bước 2.5: Vẽ các điểm tròn
    innerChartS.selectAll("circle")
        .data(validData)
        .join("circle")
        .attr("cx", d => xScaleS(d.star))
        .attr("cy", d => yScaleS(d.energyConsumption))
        .attr("r", 5)
        .attr("fill", d => colorScaleS(d.screenTech))
        .attr("opacity", 0.7); // Giảm độ mờ để thấy các điểm chồng lên nhau

    // Bước 2.6: Thêm các trục
    const bottomAxis = d3.axisBottom(xScaleS).ticks(d3.max(validData, d => d.star));
    innerChartS.append("g")
        .attr("transform", `translate(0, ${scatterplotHeight})`)
        .call(bottomAxis);

    const leftAxis = d3.axisLeft(yScaleS);
    innerChartS.append("g")
        .call(leftAxis);
    
    // Thêm nhãn cho các trục
    svg.append("text").attr("class", "axis-label").attr("x", scatterplotMargin.left + scatterplotWidth / 2).attr("y", scatterplotHeight + scatterplotMargin.top + 40).text("Star Rating");
    svg.append("text").attr("class", "axis-label").attr("transform", "rotate(-90)").attr("x", -(scatterplotMargin.top + scatterplotHeight / 2)).attr("y", 15).text("Energy Consumption (kWh)");

    // Bước 2.7: Thêm chú giải (Legend)
    const legend = svg.append("g")
        .attr("transform", `translate(${scatterplotWidth + scatterplotMargin.left + 10}, ${scatterplotMargin.top})`);

    screenTechs.forEach((tech, i) => {
        const legendRow = legend.append("g")
            .attr("transform", `translate(0, ${i * 20})`);

        legendRow.append("rect")
            .attr("width", 12)
            .attr("height", 12)
            .attr("fill", colorScaleS(tech));

        legendRow.append("text")
            .attr("x", 20)
            .attr("y", 10)
            .attr("text-anchor", "start")
            .style("font-size", "12px")
            .text(tech);
    });
}