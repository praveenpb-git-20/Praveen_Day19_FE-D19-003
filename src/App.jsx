import "./App.css";

import AnalyticsDashboard from "./components/AnalyticsDashboard";
import AnalyticsChart from "./components/AnalyticsChart";
import UserStatistics from "./components/UserStatistics";

function App() {

  const employees = [
    { id:1,name:"Praveen",department:"Development",role:"Developer"},
    { id:2,name:"Swetha",department:"HR",role:"HR Manager"},
    { id:3,name:"Girish",department:"Development",role:"Developer"},
    { id:4,name:"Kalyan",department:"Testing",role:"Tester"},
    { id:5,name:"Rahul",department:"Development",role:"Developer"},
    { id:6,name:"Anita",department:"HR",role:"Recruiter"},
    { id:7,name:"Rohan",department:"Testing",role:"QA"},
    { id:8,name:"Vinay",department:"Design",role:"UI Designer"}
  ];

  return (

    <div className="app">

      <h1>Analytics Dashboard</h1>

      <AnalyticsDashboard employees={employees}/>

      <AnalyticsChart employees={employees}/>

      <UserStatistics employees={employees}/>

    </div>

  );

}

export default App;
