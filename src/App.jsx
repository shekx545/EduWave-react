import Header from "./components/header/header";
import Sitebar from "./components/sitebar/Sitebar";

import DashboardIcon from "./assets/dashboard.png";
import CourseIcon from "./assets/Course.png";
import TaskIcon from "./assets/Task.png";
import DiscussionIcon from "./assets/Discussion.png";
import CalendarIcon from "./assets/Calendar.png";
import SettingsIcon from "./assets/Settings.png";

const data = [
  { 
    icon: DashboardIcon, 
    title: "Dashboard" 
  },
  { 
    icon: CourseIcon, 
    title: "Course" 
  },
  { 
    icon: TaskIcon, 
    title: "Tasks" 
  },
  { 
    icon: DiscussionIcon, 
    title: "Discussion" 
  },
  { 
    icon: CalendarIcon, 
    title: "Calendar" 
  },
  { 
    icon: SettingsIcon, 
    title: "Settings" 
  },
];

const App = () => {
  return (
    <div style={{ display: "flex", gap: "30px" }}>
      <Sitebar data={data} />
      <Header />
    </div>
  );
};

export default App;
