import React from "react";
import "../atlas.css";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import { LineChart } from '@mui/x-charts/LineChart';
import { axisClasses } from '@mui/x-charts/ChartsAxis';
import { BarChart } from '@mui/x-charts/BarChart';
import { ScatterChart } from '@mui/x-charts/ScatterChart';
import UserProfile from "../components/UserProfile";
import Logout from "../components/Logout";

function Data() {
    return (
        <div className="app-container">
            <div className="crew-container">
                <div className="header">A.T.L.A.S. DATA</div>

                <Status />
                {/* Main Content */}
                <div className="data-container">
                <div style={{ textAlign: 'center' }}>
                <h3>Mission Performance Data</h3>
                </div>
                    <table>
                        <tr>
                            <td>            <LineChart
                                sx={() => ({
                                    [`.${axisClasses.root}`]: {
                                        [`.${axisClasses.tick}, .${axisClasses.line}`]: {
                                            stroke: '#ffffff',
                                            strokeWidth: 3,
                                        },
                                        [`.${axisClasses.tickLabel}`]: {
                                            fill: '#ffffff',
                                        },
                                    },
                                })}
                                xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
                                series={[{ data: [2, 5.5, 2, 8.5, 1.5, 5] }]}
                                width={400}
                                height={250}
                                grid={{ vertical: true, horizontal: true }}
                            /></td>
                            <td>            <LineChart
                                xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
                                series={[
                                    {
                                        data: [2, 5.5, 2, 8.5, 1.5, 5],
                                        area: true,
                                    },
                                ]}
                                width={400}
                                height={250}
                            />
                            </td>
                        </tr>
                        <tr>
                            <td>           <LineChart
                                xAxis={[{ data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }]}
                                series={[
                                    {
                                        data: [2, 3, 5.5, 8.5, 1.5, 5, 1, 4, 3, 8],
                                        showMark: ({ index }) => index % 2 === 0,
                                    },
                                ]}
                                width={400}
                                height={250}
                            />
                            </td>
                            <td>
                                <BarChart
                                    series={[{ data: [4, 3, 5] }, { data: [1, 6, 3] }, { data: [2, 5, 6] }]}
                                    width={400}
                                    height={250}
                                /></td>
                        </tr>
                    </table>
                </div>

                 {/* Table and Query Bar Section */}
                 <div className="data-section">
                        <div className="query-bar">
                            <input 
                                type="text" 
                                placeholder="Insert query" 
                                className="query-input" 
                            />
                        </div>
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>crew_id</th>
                                    <th>Fname</th>
                                    <th>Lname</th>
                                    <th>Age</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>01</td>
                                    <td>Dua</td>
                                    <td>Lipa</td>
                                    <td>27</td>
                                </tr>
                                <tr>
                                    <td>02</td>
                                    <td>Juan</td>
                                    <td>Direction</td>
                                    <td>33</td>
                                </tr>
                                <tr>
                                    <td>03</td>
                                    <td>Joao</td>
                                    <td>Cuco</td>
                                    <td>27</td>
                                </tr>
                                <tr>
                                    <td>04</td>
                                    <td>Ana</td>
                                    <td>Conda</td>
                                    <td>37</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                {/* Navbar and Logo */}
                <Navbar />
                <div className="logo-section">
                    <img className="logo-image" src={logo} alt="ATLAS Logo" />
                </div>
                <div className="user-section">
            <UserProfile />
            <Logout />
          </div>
            </div>
        </div>
    );
}

export default Data;
