// src/components/AnalyticsChart.jsx
import React, { useEffect } from 'react';
import ApexCharts from 'apexcharts';

const Analytics4 = () => {
  useEffect(() => {
    const optionsDonutTop = {
      chart: {
        height: 120,
        width: 140,
        type: 'donut',
      },
      colors: ['#f7b731', '#45aaf2'],
      labels: ['Team', 'Users'],
      series: [3, 1],
      legend: {
        show: false,
      },
      dataLabels: {
        enabled: false,
      },
      plotOptions: {
        pie: {
          size: 35,
          donut: {
            size: '72%',
          },
          offsetX: 10,
          offsetY: -10,
          dataLabels: {
            enabled: false,
          },
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 250,
              height: 250,
            },
            plotOptions: {
              pie: {
                size: 70,
                donut: {
                  size: '72%',
                },
                offsetX: 0,
                offsetY: -20,
                dataLabels: {
                  enabled: false,
                },
              },
            },
          },
        },
      ],
    };

    const chart = new ApexCharts(document.querySelector('#analytics10'), optionsDonutTop);
    chart.render();

    return () => {
      chart.destroy();
    };
  }, []);

  return <div id="analytics10"></div>;
};

export default Analytics4;
