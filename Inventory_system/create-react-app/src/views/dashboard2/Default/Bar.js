import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import annotationPlugin from 'chartjs-plugin-annotation';
import MainCard from 'ui-component/cards/MainCard';

// Register necessary components with Chart.js
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, annotationPlugin);

const LineGraph = ({ selectedTag }) => {
    const [graphData, setGraphData] = useState(null);

    useEffect(() => {
        const fetchWeekData = async () => {
            const token = localStorage.getItem('accessToken');

            if (!token || !selectedTag) {
                return;
            }

            try {
                const response = await axios.get(`http://localhost:8000/tracks/rfid/tag/graph?real_tag_id=${selectedTag}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                console.log('API Response:', response.data); // Log API response

                const data = response.data;
                const labels = data.map(item => item.date);
                
                const inTimes = data.map(item => {
                    const [hours, minutes, seconds] = item.in_time.split(':').map(Number);
                    return hours + minutes / 60 + seconds / 3600;
                });

                const outTimes = data.map(item => {
                    const [hours, minutes, seconds] = item.out_time.split(':').map(Number);
                    return hours + minutes / 60 + seconds / 3600;
                });

                console.log('Labels:', labels);
                console.log('In Times:', inTimes);
                console.log('Out Times:', outTimes);

                setGraphData({
                    labels: labels,
                    datasets: [
                        {
                            label: 'In Time',
                            data: inTimes,
                            borderColor: 'rgba(75, 192, 192, 1)',
                            backgroundColor: 'rgba(75, 192, 192, 0.2)',
                            fill: true,
                            tension: 0.1,
                            pointBackgroundColor: 'rgba(75, 192, 192, 1)',
                            pointBorderColor: 'rgba(75, 192, 192, 1)',
                            pointRadius: 5,
                        },
                        {
                            label: 'Out Time',
                            data: outTimes,
                            borderColor: 'rgba(153, 102, 255, 1)',
                            backgroundColor: 'rgba(153, 102, 255, 0.2)',
                            fill: true,
                            tension: 0.1,
                            pointBackgroundColor: 'rgba(153, 102, 255, 1)',
                            pointBorderColor: 'rgba(153, 102, 255, 1)',
                            pointRadius: 5,
                        }
                    ]
                });
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchWeekData();
    }, [selectedTag]);

    return (
        <MainCard title="Weekly Data">
            <div>
                {graphData ? (
                    <Line
                        data={graphData}
                        options={{
                            scales: {
                                y: {
                                    beginAtZero: false,
                                    min: 8,
                                    max: 20,
                                    ticks: {
                                        stepSize: 1,
                                        callback: function (value) {
                                            const hours = Math.floor(value);
                                            const minutes = Math.round((value - hours) * 60);
                                            return `${hours}:${minutes.toString().padStart(2, '0')}`;
                                        }
                                    }
                                }
                            },
                            plugins: {
                                annotation: {
                                    annotations: {
                                        line1: {
                                            type: 'line',
                                            yMin: 9,
                                            yMax: 9,
                                            borderColor: 'rgba(255, 99, 132, 1)',
                                            borderWidth: 2,
                                            label: {
                                                content: 'Mean In Time (9 AM)',
                                                enabled: true,
                                                position: 'top'
                                            }
                                        },
                                        line2: {
                                            type: 'line',
                                            yMin: 18,
                                            yMax: 18,
                                            borderColor: 'rgba(255, 159, 64, 1)',
                                            borderWidth: 2,
                                            label: {
                                                content: 'Mean Out Time (6 PM)',
                                                enabled: true,
                                                position: 'top'
                                            }
                                        }
                                    }
                                }
                            }
                        }}
                    />
                ) : (
                    <p>Loading...</p>
                )}
            </div>
        </MainCard>
    );
};

export default LineGraph;
