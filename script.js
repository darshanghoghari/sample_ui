// ============================================
// Admin Dashboard - Interactive Features
// ============================================

// === Theme Toggle ===
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
body.classList.toggle('dark-theme', currentTheme === 'dark');

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const theme = body.classList.contains('dark-theme') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);

    // Update charts on theme change
    updateChartsTheme();
});

// === Mobile Menu Toggle ===
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    }
});

// === Chart Configuration ===
const isDarkTheme = () => body.classList.contains('dark-theme');

const getChartColors = () => {
    const dark = isDarkTheme();
    return {
        primary: 'hsl(239, 84%, 67%)',
        secondary: 'hsl(199, 89%, 48%)',
        success: 'hsl(142, 71%, 45%)',
        warning: 'hsl(38, 92%, 50%)',
        danger: 'hsl(0, 84%, 60%)',
        accent: 'hsl(271, 76%, 67%)',
        text: dark ? 'hsl(0, 0%, 98%)' : 'hsl(222, 47%, 11%)',
        textSecondary: dark ? 'hsl(217, 11%, 70%)' : 'hsl(215, 16%, 47%)',
        grid: dark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        background: dark ? 'hsl(223, 40%, 15%)' : 'hsl(0, 0%, 100%)'
    };
};

const getChartDefaults = () => {
    const colors = getChartColors();
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: colors.text,
                    font: {
                        family: 'Inter, sans-serif',
                        size: 12,
                        weight: 500
                    },
                    padding: 16,
                    usePointStyle: true,
                    pointStyle: 'circle'
                }
            },
            tooltip: {
                backgroundColor: colors.background,
                titleColor: colors.text,
                bodyColor: colors.textSecondary,
                borderColor: colors.grid,
                borderWidth: 1,
                padding: 12,
                cornerRadius: 8,
                displayColors: true,
                titleFont: {
                    family: 'Inter, sans-serif',
                    size: 13,
                    weight: 600
                },
                bodyFont: {
                    family: 'Inter, sans-serif',
                    size: 12
                }
            }
        },
        interaction: {
            mode: 'index',
            intersect: false
        }
    };
};

// === Line Chart (Revenue Overview) ===
const lineChartCtx = document.getElementById('lineChart').getContext('2d');
let lineChart = null;

const createLineChart = () => {
    const colors = getChartColors();
    const defaults = getChartDefaults();

    const data = {
        labels: ['August', 'September', 'October', 'November', 'December', 'January'],
        datasets: [{
            label: 'Revenue',
            data: [450000, 520000, 680000, 820000, 950000, 1200000],
            borderColor: colors.primary,
            backgroundColor: isDarkTheme()
                ? 'rgba(99, 102, 241, 0.1)'
                : 'rgba(99, 102, 241, 0.05)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: colors.primary,
            pointBorderColor: colors.background,
            pointBorderWidth: 2
        }]
    };

    const config = {
        type: 'line',
        data: data,
        options: {
            ...defaults,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: colors.textSecondary,
                        font: {
                            family: 'Inter, sans-serif',
                            size: 11
                        },
                        callback: function (value) {
                            return '$' + (value / 1000) + 'k';
                        }
                    },
                    grid: {
                        color: colors.grid,
                        drawBorder: false
                    }
                },
                x: {
                    ticks: {
                        color: colors.textSecondary,
                        font: {
                            family: 'Inter, sans-serif',
                            size: 11
                        }
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    };

    if (lineChart) {
        lineChart.destroy();
    }
    lineChart = new Chart(lineChartCtx, config);
};

// === Bar Chart (Module Performance) ===
const barChartCtx = document.getElementById('barChart').getContext('2d');
let barChart = null;

const createBarChart = () => {
    const colors = getChartColors();
    const defaults = getChartDefaults();

    const data = {
        labels: ['Users', 'Orders', 'Products', 'Reports', 'Analytics', 'Settings'],
        datasets: [{
            label: 'Usage Count',
            data: [12543, 8127, 5643, 3421, 6892, 2134],
            backgroundColor: [
                'rgba(99, 102, 241, 0.8)',
                'rgba(14, 165, 233, 0.8)',
                'rgba(34, 197, 94, 0.8)',
                'rgba(245, 158, 11, 0.8)',
                'rgba(139, 92, 246, 0.8)',
                'rgba(20, 184, 166, 0.8)'
            ],
            borderColor: [
                'rgb(99, 102, 241)',
                'rgb(14, 165, 233)',
                'rgb(34, 197, 94)',
                'rgb(245, 158, 11)',
                'rgb(139, 92, 246)',
                'rgb(20, 184, 166)'
            ],
            borderWidth: 2,
            borderRadius: 8,
            borderSkipped: false
        }]
    };

    const config = {
        type: 'bar',
        data: data,
        options: {
            ...defaults,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: colors.textSecondary,
                        font: {
                            family: 'Inter, sans-serif',
                            size: 11
                        }
                    },
                    grid: {
                        color: colors.grid,
                        drawBorder: false
                    }
                },
                x: {
                    ticks: {
                        color: colors.textSecondary,
                        font: {
                            family: 'Inter, sans-serif',
                            size: 11
                        }
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    };

    if (barChart) {
        barChart.destroy();
    }
    barChart = new Chart(barChartCtx, config);
};

// === Doughnut Chart (User Distribution) ===
const doughnutChartCtx = document.getElementById('doughnutChart').getContext('2d');
let doughnutChart = null;

const createDoughnutChart = () => {
    const colors = getChartColors();
    const defaults = getChartDefaults();

    const data = {
        labels: ['Free Plan', 'Basic Plan', 'Pro Plan', 'Enterprise'],
        datasets: [{
            data: [45, 25, 20, 10],
            backgroundColor: [
                'rgba(99, 102, 241, 0.8)',
                'rgba(14, 165, 233, 0.8)',
                'rgba(34, 197, 94, 0.8)',
                'rgba(245, 158, 11, 0.8)'
            ],
            borderColor: colors.background,
            borderWidth: 4,
            hoverOffset: 8
        }]
    };

    const config = {
        type: 'doughnut',
        data: data,
        options: {
            ...defaults,
            cutout: '65%',
            plugins: {
                ...defaults.plugins,
                legend: {
                    ...defaults.plugins.legend,
                    position: 'bottom'
                }
            }
        }
    };

    if (doughnutChart) {
        doughnutChart.destroy();
    }
    doughnutChart = new Chart(doughnutChartCtx, config);
};

// === Area Chart (Daily Activity) ===
const areaChartCtx = document.getElementById('areaChart').getContext('2d');
let areaChart = null;

const createAreaChart = () => {
    const colors = getChartColors();
    const defaults = getChartDefaults();

    // Generate 30 days of data
    const labels = [];
    const activeUsers = [];
    const newUsers = [];

    for (let i = 30; i >= 1; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        activeUsers.push(Math.floor(Math.random() * 5000) + 3000);
        newUsers.push(Math.floor(Math.random() * 500) + 200);
    }

    const data = {
        labels: labels,
        datasets: [
            {
                label: 'Active Users',
                data: activeUsers,
                borderColor: colors.primary,
                backgroundColor: isDarkTheme()
                    ? 'rgba(99, 102, 241, 0.1)'
                    : 'rgba(99, 102, 241, 0.05)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 4
            },
            {
                label: 'New Users',
                data: newUsers,
                borderColor: colors.success,
                backgroundColor: isDarkTheme()
                    ? 'rgba(34, 197, 94, 0.1)'
                    : 'rgba(34, 197, 94, 0.05)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 4
            }
        ]
    };

    const config = {
        type: 'line',
        data: data,
        options: {
            ...defaults,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: colors.textSecondary,
                        font: {
                            family: 'Inter, sans-serif',
                            size: 11
                        }
                    },
                    grid: {
                        color: colors.grid,
                        drawBorder: false
                    }
                },
                x: {
                    ticks: {
                        color: colors.textSecondary,
                        font: {
                            family: 'Inter, sans-serif',
                            size: 10
                        },
                        maxRotation: 0,
                        autoSkip: true,
                        maxTicksLimit: 10
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    };

    if (areaChart) {
        areaChart.destroy();
    }
    areaChart = new Chart(areaChartCtx, config);
};

// === Initialize All Charts ===
const initCharts = () => {
    createLineChart();
    createBarChart();
    createDoughnutChart();
    createAreaChart();
};

// === Update Charts on Theme Change ===
const updateChartsTheme = () => {
    initCharts();
};

// === Initialize on Page Load ===
document.addEventListener('DOMContentLoaded', () => {
    initCharts();
});

// === Tab Functionality ===
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Here you would typically load different table data
        console.log('Tab clicked:', tab.textContent);
    });
});

// === Button Group Functionality ===
const btnGroupItems = document.querySelectorAll('.btn-group-item');
btnGroupItems.forEach(btn => {
    btn.addEventListener('click', () => {
        btnGroupItems.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Here you would typically update the area chart data
        console.log('Period selected:', btn.textContent);
    });
});

// === Smooth Scroll Animation ===
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.card, .kpi-card, .module-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
};

// Initialize scroll animations
observeElements();

// === Handle Window Resize ===
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (lineChart) lineChart.resize();
        if (barChart) barChart.resize();
        if (doughnutChart) doughnutChart.resize();
        if (areaChart) areaChart.resize();
    }, 250);
});

// === Console Welcome Message ===
console.log(
    '%c🚀 Admin Dashboard',
    'color: #6366f1; font-size: 24px; font-weight: bold;'
);
console.log(
    '%cBuilt with ❤️ using vanilla JavaScript and Chart.js',
    'color: #8b5cf6; font-size: 14px;'
);
