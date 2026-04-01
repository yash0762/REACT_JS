import Card from './Components/Card'


function App() {
  const jobOpenings = [
    {
      brandLogo: "https://logos.hunter.io/google.com",
      company: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logos.hunter.io/amazon.com",
      company: "Amazon",
      datePosted: "2 weeks ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$60/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://logos.hunter.io/apple.com",
      company: "Apple",
      datePosted: "10 days ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://logos.hunter.io/meta.com",
      company: "Meta",
      datePosted: "1 week ago",
      post: "React Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$40/hr",
      location: "Remote"
    },
    {
      brandLogo: "https://logos.hunter.io/netflix.com",
      company: "Netflix",
      datePosted: "3 weeks ago",
      post: "UI/UX Designer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$65/hr",
      location: "USA"
    },
    {
      brandLogo: "https://logos.hunter.io/microsoft.com",
      company: "Microsoft",
      datePosted: "4 days ago",
      post: "Data Analyst",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$35/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://logos.hunter.io/nvidia.com",
      company: "NVIDIA",
      datePosted: "6 days ago",
      post: "AI Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$65/hr",
      location: "Remote"
    },
    {
      brandLogo: "https://logos.hunter.io/adobe.com",
      company: "Adobe",
      datePosted: "2 weeks ago",
      post: "UI Designer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$50/hr",
      location: "Noida, India"
    },
    {
      brandLogo: "https://logos.hunter.io/tesla.com",
      company: "Tesla",
      datePosted: "8 days ago",
      post: "Embedded Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "California, USA"
    },
    {
      brandLogo: "https://logos.hunter.io/salesforce.com",
      company: "Salesforce",
      datePosted: "12 days ago",
      post: "Cloud Developer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: "$58/hr",
      location: "Remote"
    }
  ];

  return (


    <div className="parent">
      {jobOpenings.map(function (elem, idx) {
        return <div key={idx}>
          <Card brandLogo={elem.brandLogo} company={elem.company} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2=
            {elem.tag2} pay={elem.pay} location={elem.location} />
        </div>
      })}
    </div>
  )
}

export default App
