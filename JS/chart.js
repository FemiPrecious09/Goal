
Chart.defaults.color = "white"


const daily = JSON.parse(localStorage.getItem("dailyCheckbox")) || []
const weekly = JSON.parse(localStorage.getItem("weeklyCheckbox")) || []
const longterm = JSON.parse(localStorage.getItem("longtermCheckbox")) || []
const monthly = JSON.parse(localStorage.getItem("monthlyCheckbox")) || []

const dailyT = JSON.parse(localStorage.getItem("dailyData")) || []
const weeklyT = JSON.parse(localStorage.getItem("weeklyData")) || []
const longtermT = JSON.parse(localStorage.getItem("longtermData")) || []
const monthlyT = JSON.parse(localStorage.getItem("monthlyData")) || []

const allTypes = ["A","B","C","D","E"]
const dailyType = JSON.parse(localStorage.getItem("dailyselectItem")) || []
const counts = allTypes.map(t=> dailyType.filter(v=> v===t).length)
const weeklyType = JSON.parse(localStorage.getItem("weeklyselectItem")) || []
const counts2 = allTypes.map(t=> weeklyType.filter(v=> v===t).length)
const longtermType = JSON.parse(localStorage.getItem("longtermselectItem")) || []
const counts3 = allTypes.map(t=> longtermType.filter(v=> v===t).length)
const monthlyType = JSON.parse(localStorage.getItem("monthlyselectItem")) || []
const counts4 = allTypes.map(t=> monthlyType.filter(v=> v===t).length)

const totalTypeCount = counts.map((count,i)=> count + counts2[i] + counts3[i] + counts4[i])
const completedGoals = [
  daily.filter(v=> v).length,
  weekly.filter(v=> v).length,
  monthly.filter(v=> v).length,
  longterm.filter(v=> v).length
];
const Tasks = [
  dailyT.length,
  weeklyT.length,
  monthlyT.length,
  longtermT.length
];
const totalGoals = [
  daily.length,
  weekly.length,
  monthly.length,
  longterm.length
];
const uncompletedGoals = totalGoals.map((t,i)=> t - completedGoals[i]);

// 🟩 Bar Chart — All Goals Overview
function renderAllGoalsChart() {
  const ctx = document.getElementById('allGoalsChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels:  ['Daily', 'Weekly', 'Monthly', 'Long-term'],
      datasets: [
        {
        label: 'Tasks',
        data: Tasks,
        backgroundColor: ['#4CAF50', '#FFC107', '#2196F3', '#9C27B0'],
        borderRadius: 6,
        barThickness:55
        },
        {
        label: 'Uncompleted',
        data: uncompletedGoals,
        backgroundColor:'#e0e4e0ff',
        borderRadius: 6,
        barThickness:45
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'All Goals Overview',
          font: { size: 25, weight: 'bold' }
        },
        legend: { 
          position:'bottom',
          labels : {font : {size:14}}
        }
      },
      scales: {
        x:{
          grid:{display : false},
          ticks:{font:{size:14}}
        },
        y: {
          beginAtZero: true,
          title: { display: true, text: 'Number of Tasks' },
          ticks : {stepSize: 1}
        }
      }
    }
  });
}

// 🟨 Pie Chart — Goal Category Distribution
function renderGoalDistributionChart() {
  const ctx = document.getElementById('goalDistributionChart').getContext('2d');

  // If no data
  if (totalGoals.every(n => n === 0)) {
    document.getElementById('goalDistributionChart').parentElement.innerHTML =
      '<div class="empty">No Goals Created</div>';
    return;
  }

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels:  ['A', 'B', 'C', 'D','E'],
      datasets: [{
        data:  totalTypeCount,
        backgroundColor: ['#d8230bff', '#FFC107', '#2196F3', '#9C27B0','#208d25ff'],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'Task Type',
          font: { size: 40, weight: 'bold' }
        },
        legend: {
          position: 'bottom',
          labels: { font: { size: 14 } }
        }
      }
    }
  });
}

// 🧠 Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderAllGoalsChart();
  renderGoalDistributionChart();
});