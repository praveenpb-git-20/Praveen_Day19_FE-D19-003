import "./UserStatistics.css";

function UserStatistics({employees}){

const developers=employees.filter(
emp=>emp.role.includes("Developer")
).length;

const testers=employees.filter(
emp=>emp.department==="Testing"
).length;

const hr=employees.filter(
emp=>emp.department==="HR"
).length;

return(

<div className="statistics">

<h2>User Statistics</h2>

<table>

<thead>

<tr>

<th>Category</th>

<th>Count</th>

</tr>

</thead>

<tbody>

<tr>

<td>Developers</td>

<td>{developers}</td>

</tr>

<tr>

<td>HR Staff</td>

<td>{hr}</td>

</tr>

<tr>

<td>Testing Team</td>

<td>{testers}</td>

</tr>

<tr>

<td>Total Employees</td>

<td>{employees.length}</td>

</tr>

</tbody>

</table>

</div>

);

}

export default UserStatistics;