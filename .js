document.getElementById('dataForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const dataStr = document.getElementById('salesData').value.split(',').map(Number);

    // Validate input
    if (dataStr.some(isNaN) || dataStr.length < 2) {
        document.getElementById('errorMessage').innerText = 'ကျေးဇူးပြုပြီး မမှန်ကန်သော အရောင်းအချက်အလက်များကို အတိအကျထည့်ပါ။';
        return;
    } else {
        document.getElementById('errorMessage').innerText = '';
    }

    const n = dataStr.length;
    const x = Array.from({ length: n }, (_, i) => i + 1);
    const sumX = x.reduce((a, b) => a + b);
    const sumY = dataStr.reduce((a, b) => a + b);
    const sumXY = x.reduce((sum, xi, i) => sum + xi * dataStr[i], 0);
    const sumX2 = x.reduce((sum, xi) => sum + xi * xi, 0);

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    // Predict next 6 months
    const futureX = Array.from({ length: 6 }, (_, i) => n + 1 + i);
    const predictions = futureX.map(xi => slope * xi + intercept);

    // Chart
    const ctx = document.getElementById('forecastChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        {
            labels: [...x.map(i => `လ ${i}`), ...futureX.map(i => `လ ${i}`)],
            datasets: [{
                label: 'အရောင်း (MMK)',
                [...dataStr, ...predictions],
            borderColor: 'blue',
            tension: 0.1
        }]
        },
    options: {
    responsive: true,
    plugins: {
        legend: {
            display: true,
            position: 'top',
        },
        tooltip: {
            callbacks: {
                label: function (tooltipItem) {
                    return `${tooltipItem.dataset.label}: ${tooltipItem.raw.toLocaleString()} MMK`;
                }
            }
        }
    },
    scales: {
        y: {
            beginAtZero: true,
            title: {
                display: true,
                text: 'MMK'
            }
        },
        x: {
            title: {
                display: true,
                text: 'လ'
            }
        }
    }
}
    });
});