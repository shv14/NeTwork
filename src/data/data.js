const jobsData = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    status: "Eligible",
    location: "Pune",
    type: "On-site",
    link: "frontenddeveloper.com",
    description: "Design and develop user interfaces for web applications using modern technologies such as React and Tailwind CSS. Collaborate with UX designers to deliver exceptional user experiences.",
    deadline: "20 Oct, 2024",
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "Microsoft",
    status: "Ineligible",
    location: "Pune",
    type: "Remote",
    link: "backenddeveloper.com",
    description: "Build and maintain scalable server-side systems using Node.js and MongoDB. Work on APIs, optimize database queries, and ensure application performance.",
    deadline: "23 Sept, 2024",
  },
  {
    id: 3,
    title: "UI Designer",
    company: "Amazon",
    status: "Eligible",
    location: "Punjab",
    type: "Remote",
    link: "uidesigner.com",
    description: "Create visually appealing and intuitive user interfaces. Work closely with developers to ensure designs are implemented accurately and improve user engagement.",
    deadline: "10 Aug, 2024",
  },
  {
    id: 4,
    title: "Software Engineer",
    company: "Netflix",
    status: "Eligible",
    location: "Gurgaon",
    type: "Remote",
    link: "softwareengineer.com",
    description: "Develop robust software solutions to support Netflix's streaming platform. Collaborate in cross-functional teams to improve system reliability and scalability.",
    deadline: "13 Dec, 2024",
  },
];


const applicationsData = [
  {
    id: 1,
    title: "UI Designer",
    company: "Amazon",
    status: "Pending",
    location: "Punjab",
    type: "Remote",
    link: "uidesigner.com",
    description: "Create visually appealing and intuitive user interfaces. Work closely with developers to ensure designs are implemented accurately and improve user engagement.",
    deadline: "10 Aug, 2024",
  },
];

const offersData = [
  {
    id: 1,
    title: "Software Engineer",
    company: "Netflix",
    status: "Offered",
    location: "Gurgaon",
    type: "Remote",
    link: "softwareengineer.com",
    description: "Develop robust software solutions to support Netflix's streaming platform. Collaborate in cross-functional teams to improve system reliability and scalability.",
    deadline: "13 Dec, 2024",
  },
];

const allposts = [
  {
    "_id": "1",
    "userId": { "username": "Shivansh Srivastav" },
    "content": "Just got my first Internship at Navagyan!",
    "media": "https://picsum.photos/id/260/300",
    "title": "Full Stack Developer",
    "profilepicture": "https://picsum.photos/id/256/300",
    "liked": false,
    "job_status": ["1", "2"]
  },
  {
    "_id": "2",
    "userId": { "username": "Sarthak Kulkarni" },
    "content": "Hello Connections! Thrilled to announce that I have secured an Internship at John Deere Pvt. Ltd. on a data scientist role.",
    "media": "https://picsum.photos/id/251/300",
    "title": "Data Scientist",
    "profilepicture": "https://picsum.photos/id/258/300",
    "liked": false,
    "job_status": ["3"]
  },
  {
    "_id": "3",
    "userId": { "username": "Bhavani Rajpurohit" },
    "content": "Hello Mitians! Successfully cleared your fathers's dream job. I hope you guys keep dreaming even greater so that I can clear that too. Happy dreaming!",
    "media": "https://picsum.photos/id/252/300",
    "title": "DSA Expert",
    "profilepicture": "https://picsum.photos/id/203/300",
    "liked": false,
    "job_status": ["1"]
  },
  {
    "_id": "4",
    "userId": { "username": "Pranay Shingare" },
    "content": "Hi guys! It has been hell of a ride with MIT placements, got me nowhere though. No offer letters, No opportunities in hand still rockin'",
    "media": "https://picsum.photos/id/250/300",
    "title": "Video Editor",
    "profilepicture": "https://picsum.photos/id/200/300",
    "liked": false,
    "job_status": ["2"]
  },
];

export { jobsData, applicationsData, offersData, allposts }