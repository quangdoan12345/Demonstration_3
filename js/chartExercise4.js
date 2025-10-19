const svg = d3.select(".responsive-svg-container")
  .append("svg")
  .attr("viewBox", "0 0 600 300")
  .style("border", "1px solid black");

d3.csv("data/clean_tvdata.csv", d => ({
  Brand_Reg: d.Brand_Reg,
  Avg_mode_power: +d.Avg_mode_power
})).then(data => {
  createBarChart(data);
});

const createBarChart = data => {
  const brandAvgPower = d3.rollups(
    data,
    v => d3.mean(v, d => d.Avg_mode_power),
    d => d.Brand_Reg
  );

  const processed = brandAvgPower.map(([Brand_Reg, avgPower]) => ({
    Brand_Reg,
    avgPower
  }));

  const top5 = processed.sort((a, b) => d3.descending(a.avgPower, b.avgPower)).slice(0, 5);

  const margin = { top: 50, right: 50, bottom: 50, left: 150 };
  const chartWidth = 500 - margin.left - margin.right;
  const chartHeight = 200;

  const xScale = d3.scaleLinear()
    .domain([0, d3.max(top5, d => d.avgPower)]) //- Đặt miền đầu vào (input domain) từ 0 đến giá trị lớn nhất của avgPower trong mảng top5.
    .range([0, chartWidth]); // Gia tri cang lon, thanh cang dai

  const yScale = d3.scaleBand() // dung cho du lieu phan loai (categorical)
    .domain(top5.map(d => d.Brand_Reg))
    .range([margin.top, margin.top + chartHeight]) //Dat vi tri tu tren xuong duoi
    .padding(0.4);

    //Tao nhom g cho truc Y
  const barGroup = svg
    .selectAll("g.bar-group")
    .data(top5)
    .join("g") //Tao moi hoac cap nhat nhom g
    .attr("class", "bar-group")
    .attr("transform", d => `translate(${margin.left}, ${yScale(d.Brand_Reg)})`); //- Di chuyển mỗi nhóm thanh đến đúng vị trí theo trục Y, và lùi sang phải theo margin.left.


  barGroup
    .append("rect")
    .attr("width", d => xScale(d.avgPower)) //Dat chieu rong theo avgPower
    .attr("height", yScale.bandwidth()) //Chieu cao cua thanh
    .attr("fill", "orange");

  barGroup
    .append("text")
    .attr("x", d => xScale(d.avgPower) + 5)
    .attr("y", yScale.bandwidth() / 2)
    .attr("dy", "0.35em")
    .style("font-size", "12px")
    .text(d => d.avgPower.toFixed(1));

  barGroup
    .append("text")
    .attr("x", -5)
    .attr("y", yScale.bandwidth() / 2)
    .attr("dy", "0.35em")
    .attr("text-anchor", "end")
    .style("font-size", "10px")
    .text(d => d.Brand_Reg);

  svg.append("text")
    .attr("x", 300)
    .attr("y", 30)
    .attr("text-anchor", "middle")
    .style("font-size", "16px")
    .style("font-weight", "bold")
    .text("Top 5 Brands with Highest Average Power Consumption");

    // Chú thích màu cam
    svg.append("rect")
    .attr("x", 400)
    .attr("y", 260)
    .attr("width", 15)
    .attr("height", 15)
    .attr("fill", "orange");

    svg.append("text")
    .attr("x", 420)
    .attr("y", 272)
    .attr("alignment-baseline", "middle")
    .style("font-size", "12px")
    .text("Avg Power Consumption (Mean)");
};