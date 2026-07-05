// Replace with your own real projects, images, and links.

const projects = [
  {
    id: "task-flow",
    name: "TaskFlow — Task Manager App",
    image: "/projects/task-flow.svg",
    tagline: "A drag-and-drop Kanban board for organizing daily tasks.",
    stack: ["React", "Context API", "CSS Modules", "LocalStorage API"],
    description:
      "TaskFlow is a Kanban-style task management app where users can create boards, add tasks, and move them across To Do, In Progress, and Done columns using drag and drop. It uses the browser's local storage so tasks persist between sessions without a backend.",
    liveUrl: "https://example.com/task-flow",
    githubUrl: "https://github.com/yourusername/task-flow",
    challenges:
      "Implementing smooth drag-and-drop behavior across columns while keeping the state in sync was the trickiest part, especially handling edge cases like dropping a task back into the same column at a different position.",
    improvements:
      "Planning to add user accounts with a real backend (Node.js + MongoDB), due dates with reminders, and a dark mode toggle.",
  },
  {
    id: "quickbite",
    name: "QuickBite — Restaurant Ordering UI",
    image: "/projects/quickbite.svg",
    tagline: "A responsive food ordering interface with cart and checkout flow.",
    stack: ["React", "React Router", "Tailwind CSS", "Fake Store REST API"],
    description:
      "QuickBite is a restaurant menu and ordering interface. Users can browse categorized menu items, add them to a cart, adjust quantities, and go through a mock checkout flow. Built to practice component composition, routing, and global cart state.",
    liveUrl: "https://example.com/quickbite",
    githubUrl: "https://github.com/yourusername/quickbite",
    challenges:
      "Managing the cart state globally without prop-drilling, and keeping the layout fully responsive across a wide range of menu item card sizes, took the most iteration.",
    improvements:
      "Future plans include adding real payment integration, order tracking, and a restaurant admin dashboard to manage the menu.",
  },
  {
    id: "weathernow",
    name: "WeatherNow — Weather Forecast App",
    image: "/projects/weathernow.svg",
    tagline: "A clean weather dashboard with 5-day forecast and city search.",
    stack: ["React", "Axios", "OpenWeather API", "CSS Grid"],
    description:
      "WeatherNow lets users search any city and instantly see the current conditions plus a 5-day forecast, with icons and backgrounds that change based on weather conditions and time of day.",
    liveUrl: "https://example.com/weathernow",
    githubUrl: "https://github.com/yourusername/weathernow",
    challenges:
      "Handling API rate limits and gracefully showing loading and error states (like an invalid city name) without breaking the layout was the main challenge.",
    improvements:
      "Would like to add geolocation-based auto-detection, hourly forecasts, and the ability to save favorite cities.",
  },
];

export default projects;
