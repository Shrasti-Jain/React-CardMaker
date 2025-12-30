import Card from './Components/Card'

const App = () => {
  const data = [
  {
    company: "Amazon",
    logo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
    role: "Senior UI/UX Designer",
    type: "Part-Time",
    level: "Senior Level",
    salary: "$120/hr",
    location: "Mumbai, India",
    posted: "5 days ago",
    saved: false
  },
  {
    company: "Google",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png",
    role: "Graphic Designer",
    type: "Part-Time",
    level: "Flexible Schedule",
    salary: "$150–220k",
    location: "Kochi, India",
    posted: "30 days ago",
    saved: true
  },
  {
    company: "Microsoft",
    logo: "https://download.logo.wine/logo/Microsoft_Store/Microsoft_Store-Logo.wine.png",
    role:  "Data Scientist",
    type: "Contract",
    level: "Remote",
    salary: "$85/hr",
    location: "Chennai, India",
    posted: "18 days ago",
    saved: false
  },
  {
    company: "IBM",
    logo: "https://blog.logomaster.ai/hs-fs/hubfs/ibm-logo-1967.jpg?width=672&height=454&name=ibm-logo-1967.jpg",
    role: "UX Designer",
    type: "Full-Time",
    level: "In Office",
    salary: "$200–250k",
    location: "Bangalore, India",
    posted: "5 days ago",
    saved: true
  },
  {
    company: "Tesla",
    logo: "https://www.pngplay.com/wp-content/uploads/13/Tesla-Logo-PNG-HD-Quality.png",
    role: "Junior UI/UX Designer",
    type: "Contract",
    level: "Remote",
    salary: "$100/hr",
    location: "Delhi, India",
    posted: "5 days ago",
    saved: false
  },
  {
    company: "Apple",
    logo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    role: "Graphic Designer",
    type: "Full-Time",
    level: "Flexible Schedule",
    salary: "$85–120k",
    location: "Kerala, India",
    posted: "5 days ago",
    saved: true
  }
  ,
  {
    company: "Oracle",
    logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOVjTWaheo4E99cgYZ6y14tpsgHlm0VN8Hw&s",
    role:"Database Administrator",
    type: "Full-Time",
    level: "Flexible Schedule",
    salary: "$70/hour",
    location: "Santa Clara, USA",
    posted: "5 days ago",
    saved: true
  }
];

 return (
    <>
      <div className="parent">
       {data.map((elem)=>{
        return <Card companyinfo={elem}/>
       })}
      </div>
    </>
  )
}

export default App
