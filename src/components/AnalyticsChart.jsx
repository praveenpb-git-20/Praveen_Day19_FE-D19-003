import "./AnalyticsChart.css";

import {

BarChart,
Bar,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
ResponsiveContainer

} from "recharts";

function AnalyticsChart({employees}){

const departments={};

employees.forEach((emp)=>{

departments[emp.department]=(departments[emp.department]||0)+1;

});

const data=Object.keys(departments).map((key)=>({

department:key,

employees:departments[key]

}));

return(

<div className="chart-container">

<h2>Department Analytics</h2>

<ResponsiveContainer width="100%" height={350}>

<BarChart data={data}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="department"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="employees" fill="#3498db"/>

</BarChart>

</ResponsiveContainer>

</div>

);

}

export default AnalyticsChart;