document.addEventListener("DOMContentLoaded", () => {
  // Lấy ra phần "tên file" từ đường dẫn URL hiện tại
  // Ex: http/televisons.html -> current = televisions.html
  let currentPage = window.location.pathname.split("/").pop();

  // Nếu không có tên file (ví dụ chỉ mở "http://localhost/")
  // thì mặc định coi như đang ở "index.html"
  if (currentPage === "") {
    currentPage = "index.html";
  }

  // Tìm tất cả các link trong thanh navbar
  const navLinks = document.querySelectorAll(".navbar a");

  // Duyệt qua từng link để so sánh với trang hiện tại
  navLinks.forEach(link => {
    const linkHref = link.getAttribute("href"); // lấy đường dẫn trong href
    if (linkHref === currentPage) {
      // Nếu trùng với trang hiện tại → thêm class "active"
      link.classList.add("active");
    }
  });
});

//Exercise 4.3
// const svg = d3.select(".responsive-svg-container")
//     .append("svg")
//       .attr("viewBox", "0 0 250 150")
//       .style("border", "1px solid black");

// svg
//   .append("rect")


//Exercise 4.4: Load data from csv

// d3.csv("data/clean_tvdata.csv", d => {
//   return {
//     Brand_Reg: d.Brand_Reg,
//     Model_No: d.Model_No,
//     Avg_mode_power: +d.Avg_mode_power
//   };

// }).then(data => {
//   console.log(data);
//   //Step 1
//   const brandModelCount = d3.rollups( //roll up = group by + count
//     data,
//     v => ({
//       modelCount: new Set(v.map(d => d.Model_No)).size, //- new Set giúp đếm số model khác nhau 
//       avgPower: d3.mean(v,d => +d.Avg_mode_power) //Tinh trung binh mode power
//     }),

//     d => d.Brand_Reg //Nhom theo brand
//   );

//   // Step 2: Chuyển thành mảng đối tượng
//   const processed = brandModelCount.map(([Brand_Reg, stats]) => ({ //stats la bien de luu tru [Brands {Count , avgPower}]
//     Brand_Reg, 
//     count: stats.modelCount,
//     avgPower: stats.avgPower
//   }));
//   //Sau step 1 du lieu se theo dang ["samsung", 12]= > [Brand_Reg: "sumsung", Count: 12]

//   // Bước 3: Tìm 5 hãng có nhiều model nhất
//   // Sắp xếp giảm dần theo số lượng model
//   const sorted = processed.sort((a, b) => d3.descending(a.count, b.count));

//   // Lấy top 5 hãng
//   const top5 = sorted.slice(0, 5);

//   drawBarChart(top5);
//   create_powerBarChart(top5);

// });

// function drawBarChart(data) {
//   const svg = d3.select(".modelChart");
//   const width = 700;
//   const height = 600;
//   const margin = { top: 20, right: 20, bottom: 50, left: 50 };

//   const x = d3.scaleBand()
//     .domain(data.map(d => d.Brand_Reg))
//     .range([margin.left, width - margin.right])
//     .padding(0.4);

//   const y = d3.scaleLinear()
//     .domain([0, d3.max(data, d => d.count)])
//     .range([height - margin.bottom, margin.top]);

//   svg.selectAll("rect")
//     .data(data)
//     .enter()
//     .append("rect")
//     .attr("x", d => x(d.Brand_Reg))
//     .attr("y", d => y(d.count))
//     .attr("width", x.bandwidth())
//     .attr("height", d => height - margin.bottom - y(d.count))
//     .attr("fill", "steelblue");

//   // Trục X
//   svg.append("g")
//     .attr("transform", `translate(0,${height - margin.bottom})`)
//     .call(d3.axisBottom(x));

//   // Trục Y
//   svg.append("g")
//     .attr("transform", `translate(${margin.left},0)`)
//     .call(d3.axisLeft(y));

//   svg.append("text")
//   .attr("x", width / 2 + 10)
//   .attr("y", margin.top)
//   .attr("text-anchor", "middle")
//   .attr("font-size", "16px")
//   .attr("font-weight", "bold")
//   .text("Top 5 brands have the greatest number of models");

//   svg.append("text")
//   .attr("x", width / 2)
//   .attr("y", height - 10)
//   .attr("text-anchor", "middle")
//   .attr("font-size", "12px")
//   .text("Brands");

//   svg.append("text")
//   .attr("transform", "rotate(-90)")
//   .attr("x", -height / 2)
//   .attr("y", 15)
//   .attr("text-anchor", "middle")
//   .attr("font-size", "12px")
//Load data from csv


  





//Exercise 5:
d3.csv("data/clean_tvdata.csv", d => {
  return {
    Brand_Reg: d.Brand_Reg,
    Model_No: d.Model_No,
    Avg_mode_power: +d.Avg_mode_power,
    Star2: +d.Star2,
    energy_consumption: +d.energy_consumption,
    Screen_Tech: d.Screen_Tech.trim(), //Xoa khoang trang
    screensize_inches: +d.screensize_inches
  };
}).then(data => {
  // Lọc dữ liệu hợp lệ
// --- LỌC DỮ LIỆU ---
const filteredData = data.filter(d => d.Star2 > 0 && d.energy_consumption > 0);

// --- SCATTER PLOT ---
const margin = { top: 40, right: 200, bottom: 60, left: 70 },
      width = 750 - margin.left - margin.right,
      height = 400 - margin.top - margin.bottom;

const svg = d3.select(".scatterPlot")
  .attr("width", width + margin.left + margin.right)
  .attr("height", height + margin.top + margin.bottom);

const g = svg.append("g")
  .attr("transform", `translate(${margin.left},${margin.top})`);

const x = d3.scaleLinear()
  .domain([0, d3.max(filteredData, d => d.Star2)])
  .range([0, width])
  .nice();

const y = d3.scaleLinear()
  .domain([0, d3.max(filteredData, d => d.energy_consumption)])
  .range([height, 0])
  .nice();

g.append("g")
  .attr("transform", `translate(0, ${height})`)
  .call(d3.axisBottom(x));

g.append("g").call(d3.axisLeft(y));

// --- COLOR SCALE ---
const techs = Array.from(new Set(filteredData.map(d => d.Screen_Tech))).sort();

const palette = d3.schemeTableau10 || d3.schemeCategory10;
const color_scatterplot = d3.scaleOrdinal()
  .domain(techs)
  .range(palette);

// --- NHÃN TRỤC & TIÊU ĐỀ ---
svg.append("text")
  .attr("x", width / 2 + margin.left)
  .attr("y", height + margin.top + 50)
  .attr("text-anchor", "middle")
  .text("Star Rating");

svg.append("text")
  .attr("transform", "rotate(-90)")
  .attr("x", - (height / 2) - margin.top)
  .attr("y", margin.left - 50)
  .attr("text-anchor", "middle")
  .text("Energy Consumption (kWh/year)");

svg.append("text")
  .attr("x", (width + margin.left + margin.right) / 2)
  .attr("y", margin.top / 2)
  .attr("text-anchor", "middle")
  .style("font-size", "18px")
  .style("font-weight", "bold")
  .text("Scatterplot of Energy Consumption vs Star Rating");

// --- VẼ CÁC ĐIỂM ---
g.selectAll("circle")
  .data(filteredData)
  .enter()
  .append("circle")
    .attr("cx", d => x(d.Star2))
    .attr("cy", d => y(d.energy_consumption))
    .attr("r", 5)
    .attr("fill", d => color_scatterplot(d.Screen_Tech))
    .attr("stroke", "rgba(0,0,0,0.15)")
    .attr("opacity", 0.85);

// --- LEGEND ---
const legend_scatterplot = svg.append("g")
  .attr("class", "legend_scatterplot")
  .attr("transform", `translate(${width + margin.left + 20}, ${margin.top})`);

const legendPadding = 8;
const itemHeight = 22;
const legendWidth = 160;
const legendHeight = techs.length * itemHeight + legendPadding * 2;

legend_scatterplot.append("rect")
  .attr("x", -legendPadding)
  .attr("y", -legendPadding)
  .attr("width", legendWidth)
  .attr("height", legendHeight)
  .attr("rx", 6)
  .attr("ry", 6)
  .attr("fill", "white")
  .attr("stroke", "#ddd")
  .attr("opacity", 0.95);

const items = legend_scatterplot.selectAll(".legendItem")
  .data(techs)
  .enter()
  .append("g")
    .attr("class", "legendItem")
    .attr("transform", (d, i) => `translate(0, ${i * itemHeight})`);

items.append("rect")
  .attr("x", 6)
  .attr("y", 4)
  .attr("width", 14)
  .attr("height", 14)
  .attr("rx", 2)
  .attr("ry", 2)
  .attr("fill", d => color_scatterplot(d))
  .attr("stroke", "#666")
  .attr("opacity", 0.95);

items.append("text")
  .attr("x", 26)
  .attr("y", 14)
  .text(d => d)
  .style("font-size", "12px")
  .attr("alignment-baseline", "middle");

legend_scatterplot.raise();



  // --- DONUT CHART ---
  const donutWidth = 500, donutHeight = 400, donutMargin = 20;
  const radius = Math.min(donutWidth, donutHeight) / 2 - 40;

  const donutSvg = d3.select(".donutChart")
    .attr("width", donutWidth)
    .attr("height", donutHeight)
    .append("g")
    .attr("transform", `translate(${donutWidth / 2 - 70}, ${donutHeight / 2})`);

  // average energy consumption theo screen_tech
  const energyByTech = d3.rollup(
    filteredData,
    v => d3.mean(v, d => d.energy_consumption),
    d => d.Screen_Tech
  );

  const color = d3.scaleOrdinal()
    .domain(Array.from(energyByTech.keys()))
    .range(d3.schemeSet2);

  const pie = d3.pie()
    .value(d => d[1]);  

  const data_ready = pie(Array.from(energyByTech));

  const arc = d3.arc()
    .innerRadius(radius * 0.5)
    .outerRadius(radius * 0.9);

  donutSvg.selectAll("path")
    .data(data_ready)
    .enter()
    .append("path")
      .attr("d", arc)
      .attr("fill", d => color(d.data[0]))
      .attr("stroke", "white")      // đường viền giữa lát
      .attr("stroke-width", 2)      // độ dày đường viền
      .style("opacity", 0.8);

  donutSvg.append("text")
        .attr("x", donutWidth / 2 - 195)
        .attr("y", donutHeight /2 - 380)
        .attr("text-anchor", "middle")
        .style("font-size", "16px").style("font-weight", "bold")
        .text("Avg Energy Comsumption (kWh/year) by Screen Technology");
  

const labelArc = d3.arc()
  .innerRadius(radius * 0.7)  // đặt text giữa vòng donut
  .outerRadius(radius * 0.7);

donutSvg.selectAll(".slice-label")
  .data(data_ready)
  .enter()
  .append("text")
    .attr("class", "slice-label")
    .attr("transform", d => `translate(${labelArc.centroid(d)})`)
    .attr("text-anchor", "middle")
    .attr("dy", "0.35em")
    .style("font-size", "11px")
    .style("fill", "#111")
    .text(d => Math.round(d.data[1]));
  
  // Legend
  const legend = donutSvg.append("g")
    .attr("transform", `translate(${radius + 20}, -${radius - 90})`);

  const legendItems = Array.from(energyByTech.keys());
  legend.selectAll("rect")
    .data(legendItems)
    .enter()
    .append("rect")
      .attr("x", 0)
      .attr("y", (d, i) => i * 20)
      .attr("width", 12)
      .attr("height", 12)
      .attr("fill", d => color(d));

  legend.selectAll("text")
    .data(legendItems)
    .enter()
    .append("text")
      .attr("x", 20)
      .attr("y", (d, i) => i * 20 + 10)
      .text(d => d)
      .style("font-size", "12px")
      .attr("alignment-baseline", "middle");


  //-----------------barChart (55-inch TVs only)
  const data55 = filteredData.filter(d => d.screensize_inches === 55);

  const energyByTech55 = d3.rollup(
    data55,
    v => d3.mean(v, d => d.energy_consumption),
    d => d.Screen_Tech
  );

    const barData = Array.from(energyByTech55, ([screenTech, avgEnergy]) => ({ screenTech, avgEnergy }))
                       .sort((a, b) => b.avgEnergy - a.avgEnergy);

  const colorScale = d3.scaleOrdinal()
    .domain(barData.map(d => d.screenTech)) // Lấy domain trực tiếp từ dữ liệu sắp vẽ
    .range(["#8c96c4", "#2ca02c", "#ff7f0e"]); // Màu theo thứ tự dữ liệu đã sắp xếp (cao -> thấp)
                    
  const barMargin = { top: 40, right: 20, bottom: 90, left: 80 },
        barWidth = 500 - barMargin.left - barMargin.right,
        barHeight = 450 - barMargin.top - barMargin.bottom;

  const barSvg = d3.select(".barChart")
    .attr("width", barWidth + barMargin.left + barMargin.right)
    .attr("height", barHeight + barMargin.top + barMargin.bottom)
    .append("g")
    .attr("transform", `translate(${barMargin.left},${barMargin.top})`);

  const xBar = d3.scaleBand()
    .domain(barData.map(d => d.screenTech))
    .range([0, barWidth])
    .padding(0.2);

  const yBar = d3.scaleLinear()
    .domain([0, d3.max(barData, d => d.avgEnergy)]).nice()
    .range([barHeight, 0]);

  barSvg.append("g")
    .attr("transform", `translate(0, ${barHeight})`)
    .call(d3.axisBottom(xBar))
    .selectAll("text")
    .attr("transform", "rotate(-35)")
    .style("text-anchor", "end");

  barSvg.append("g").call(d3.axisLeft(yBar));

  barSvg.selectAll(".bar")
    .data(barData)
    .enter()
    .append("rect")
      .attr("class", "bar")
      .attr("x", d => xBar(d.screenTech))
      .attr("y", d => yBar(d.avgEnergy))
      .attr("width", xBar.bandwidth())
      .attr("height", d => barHeight - yBar(d.avgEnergy))
      .attr("fill", d => colorScale(d.screenTech));

  barSvg.selectAll(".bar-label")
    .data(barData)
    .enter()
    .append("text")
      .attr("class", "bar-label")
      .attr("x", d => xBar(d.screenTech) + xBar.bandwidth() / 2)
      .attr("y", d => yBar(d.avgEnergy) - 6)
      .attr("text-anchor", "middle")
      .style("font-size", "11px")
      .text(d => Math.round(d.avgEnergy));

  // Titles
  d3.select(".barChart")
    .append("text")
      .attr("x", (barWidth + barMargin.left + barMargin.right) / 2)
      .attr("y", 20)
      .attr("text-anchor", "middle")
      .style("font-size", "16px")
      .style("font-weight", "bold")
      .text('Avg Energy Consumption by Screen Technology (55" TVs)');

  d3.select(".barChart")
    .append("text")
      .attr("x", (barWidth + barMargin.left + barMargin.right) / 2)
      .attr("y", barHeight + barMargin.top + 70)
      .attr("text-anchor", "middle")
      .text("Screen Technology");

  d3.select(".barChart")
    .append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", - (barHeight + barMargin.top) / 2)
      .attr("y", 18)
      .attr("text-anchor", "middle")
      .text("Avg Energy Consumption (kWh/year)");


  
  
  //--------------------------Line Chart --------------------------------------//
  d3.csv("data/Ex5_ARE_Spot_Prices.csv").then(priceData => {
      // Các tên cột tương ứng với các bang
      const states = [
          "queensland",
          "nsw",
          "victoria",
          "south_australia",
          "tasmania",
          "snowy"
      ];

      // Chuyển dữ liệu wide → long
      const longData = [];
      priceData.forEach(d => {
          const year = +d.Year;
          states.forEach(state => {
              if (d[state] !== "" && !isNaN(+d[state])) {
                  longData.push({ year, state, price: +d[state] });
              }
          });
      });

      // Sắp xếp dữ liệu theo năm để đảm bảo các đường được vẽ đúng thứ tự
      longData.sort((a, b) => a.year - b.year);

      // Thiết lập SVG
      const lineSvg = d3.select(".lineChart")
          .attr("width", 900)
          .attr("height", 450);

      const lineMargin = { top: 50, right: 150, bottom: 60, left: 80 },
            lineWidth = +lineSvg.attr("width") - lineMargin.left - lineMargin.right,
            lineHeight = +lineSvg.attr("height") - lineMargin.top - lineMargin.bottom;

      const lineG = lineSvg.append("g")
          .attr("transform", `translate(${lineMargin.left},${lineMargin.top})`);

      // Tạo scale
      const xLine = d3.scaleLinear()
          .domain(d3.extent(longData, d => d.year))
          .range([0, lineWidth]);

      const yLine = d3.scaleLinear()
          .domain([0, d3.max(longData, d => d.price)])
          .range([lineHeight, 0]);

      const lineColor = d3.scaleOrdinal()
          .domain(states)
          .range(d3.schemeTableau10);

      // Vẽ line
      const lineGenerator = d3.line()
          .x(d => xLine(d.year))
          .y(d => yLine(d.price));

      const groupedData = d3.group(longData, d => d.state);

      groupedData.forEach((values, state) => {
          lineG.append("path")
              .datum(values)
              .attr("fill", "none")
              .attr("stroke", lineColor(state))
              .attr("stroke-width", 2)
              .attr("d", lineGenerator);
      });

      // Trục X và Y
      lineG.append("g")
          .attr("transform", `translate(0,${lineHeight})`)
          .call(d3.axisBottom(xLine).tickFormat(d3.format("d")));

      lineG.append("g")
          .call(d3.axisLeft(yLine));

      // Nhãn trục
      lineSvg.append("text")
          .attr("x", lineMargin.left + lineWidth / 2)
          .attr("y", lineMargin.top + lineHeight + 45)
          .attr("text-anchor", "middle")
          .text("Year");

      lineSvg.append("text")
          .attr("transform", "rotate(-90)")
          .attr("x", - (lineMargin.top + lineHeight / 2))
          .attr("y", 25)
          .attr("text-anchor", "middle")
          .text("$ per megawatt hour");

      // Tiêu đề
      lineSvg.append("text")
          .attr("x", lineMargin.left + lineWidth / 2)
          .attr("y", 25)
          .attr("text-anchor", "middle")
          .style("font-size", "18px")
          .style("font-weight", "bold")
          .text("Spot Power Prices by State (1998–2024)");

      // Legend
      const lineLegend = lineSvg.append("g")
          .attr("transform", `translate(${lineWidth + lineMargin.left + 10}, ${lineMargin.top})`);

      states.forEach((state, i) => {
          const legendRow = lineLegend.append("g")
              .attr("transform", `translate(0, ${i * 20})`);

          legendRow.append("rect")
              .attr("width", 12)
              .attr("height", 12)
              .attr("fill", lineColor(state));

          legendRow.append("text")
              .attr("x", 18)
              .attr("y", 10)
              .attr("text-anchor", "start")
              .style("font-size", "12px")
              .text(state.replace("_", " "));
      });
});

});






