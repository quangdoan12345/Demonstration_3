//Bar chart question 1
var canvasElement = document.getElementById("tvtechChart");

// Mảng labels cho trục X
const labels = ["LCD", "LCD (LED)", "OLED"];

var config = {
    type: "bar",
    data: {
        labels: labels,
        // Tách dữ liệu thành 3 datasets, mỗi dataset là một cột
        datasets: [
            {
                label: 'Number of LCD screens',
                data: [460, null, null], // Chỉ có giá trị ở vị trí đầu tiên
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
            },
            {
                label: 'Number of LCD (LED) screens',
                data: [null, 3785, null], // Chỉ có giá trị ở vị trí thứ hai
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
            },
            {
                label: 'Number of OLED screens',
                data: [null, null, 316], // Chỉ có giá trị ở vị trí cuối cùng
                backgroundColor: 'rgba(255, 206, 86, 0.5)',
            }
        ],
    },
    options: {
        // Tùy chọn thêm để biểu đồ đẹp hơn
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Number of screens'
                }
            }
        }
    }
};

var tvtechChart = new Chart(canvasElement, config);

//Horizontal bar chart question 2
const ctx = document.getElementById('tvscreensizeChart').getContext('2d');
  const myHorizontalChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['16-19', '20-29', '30-39', '40-49', '50-59', '60-69', '70-79', '80-89', '90-99', '100-116'],
      datasets: [{
        label: 'Number of TVs in different inches',
        data: [22, 217, 305, 607, 1221, 870, 764, 425, 74, 56],
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      }]
    },
    options: {
      indexAxis: 'y', // Đây là dòng quan trọng để chuyển sang biểu đồ ngang
      responsive: true,
      scales: {
        x: {
            grid: {display: true //Xoa grid
            },
          beginAtZero: true
        },
        y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'TV screensize (inches)'
                }
            }
      }
    }
  });

 


 //Bar chart tv power consume chart
var canvasElement = document.getElementById("tvpowerconsumeChart");

var config = {
    type: "bar",
    data: {
        labels: ["LCD", "LCD (LED)", "OLED"],
        // Tách dữ liệu thành 3 datasets, mỗi dataset là một cột
        datasets: [
            {
                label: 'Average power consume of LCD',
                data: [81.965, null, null], // Chỉ có giá trị ở vị trí đầu tiên
                backgroundColor: 'rgba(75, 192, 192, 0.5)', // Màu xanh ngọc
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            },
            {
                label: 'Average power consume of LCD (LED)',
                data: [null, 120.7, null], // Chỉ có giá trị ở vị trí thứ hai
                backgroundColor: 'rgba(153, 102, 255, 0.5)', // Màu tím
                borderColor: 'rgba(153, 102, 255, 1)',
                borderWidth: 1
            },
            {
                label: 'Average power consume of OLED',
                data: [null, null, 132.62], // Chỉ có giá trị ở vị trí cuối cùng
                backgroundColor: 'rgba(255, 159, 64, 0.5)', // Màu cam
                borderColor: 'rgba(255, 159, 64, 1)',
                borderWidth: 1
            }
        ],
    },
    options: {
        plugins: {
            title: {
                display: true,
                text: 'Average Power Consumption by TV Technology',
                font: {
                    size: 16
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        // Chỉ hiển thị tooltip cho cột có dữ liệu
                        if (context.parsed.y !== null) {
                            return `${context.dataset.label}: ${context.parsed.y} W`;
                        }
                        return null;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Power Consumption (Watts)'
                }
            }
        }
    }
};

var tvpowerconsumeChart = new Chart(canvasElement, config);