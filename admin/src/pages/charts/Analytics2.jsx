// src/components/AnalyticsChart.jsx
import React, { useEffect } from 'react';
import ApexCharts from 'apexcharts';

const Analytics2 = () => {
  useEffect(() => {
    const options = {
      chart: {
        type: 'bar',
        width: 120,
        height: 50,
        sparkline: {
          enabled: true,
        },
      },
      colors: ['#2bcbba'],
      plotOptions: {
        bar: {
          columnWidth: '20%',
          endingShape: 'rounded',
        },
      },
      series: [
        {
          data: [15, 55, 60, 69, 53, 35, 54],
        },
      ],
      labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      xaxis: {
        crosshairs: {
          width: 1,
        },
      },
      tooltip: {
        fixed: {
          enabled: false,
        },
        x: {
          show: false,
        },
        y: {
          title: {
            formatter: function () {
              return '';
            },
          },
        },
        marker: {
          show: false,
        },
      },
      responsive: [
        {
          breakpoint: 360,
          options: {
            chart: {
              width: 60,
              height: 60,
            },
          },
        },
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 100,
              height: 80,
            },
          },
        },
      ],
    };

    const chart = new ApexCharts(document.querySelector('#analytics8'), options);
    chart.render();

    return () => {
      chart.destroy();
    };
  }, []);

  return <div id="analytics8"></div>;
};

export default Analytics2;
