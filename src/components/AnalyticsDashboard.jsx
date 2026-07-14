import "./AnalyticsDashboard.css";

function AnalyticsDashboard({employees}){

const totalEmployees = employees.length;

const developers = employees.filter(
(emp)=>emp.department==="Development"
).length;

const hr = employees.filter(
(emp)=>emp.department==="HR"
).length;

const testing = employees.filter(
(emp)=>emp.department==="Testing"
).length;

const design = employees.filter(
(emp)=>emp.department==="Design"
).length;

const cards=[
{
title:"Total Employees",
value:totalEmployees,
icon:"👥"
},
{
title:"Developers",
value:developers,
icon:"💻"
},
{
title:"HR",
value:hr,
icon:"🧑‍💼"
},
{
title:"Testing",
value:testing,
icon:"🧪"
},
{
title:"Design",
value:design,
icon:"🎨"
}
];

return(

<div className="dashboard">

{
cards.map((card,index)=>(

<div className="card" key={index}>

<div className="icon">{card.icon}</div>

<h2>{card.value}</h2>

<p>{card.title}</p>

</div>

))
}

</div>

);

}

export default AnalyticsDashboard;