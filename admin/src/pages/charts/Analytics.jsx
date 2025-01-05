// src/components/AnalyticsChart.jsx
import React, { useEffect } from 'react';
import ApexCharts from 'apexcharts';

const Analytics = () => {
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
      colors: ['#8E54E9'],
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

      const chart = new ApexCharts(document.querySelector('#analytics7'), options);
      chart.render();

      return () => {
        chart.destroy();
      };
    }, []);

    return <div id="analytics7"></div>;
  };

  export default Analytics;
