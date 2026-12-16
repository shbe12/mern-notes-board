import {useState} from "react";
import Navbar from "../components/Navbar";
import RateLimitedUI from "../components/RateLimitedUI";

const HomePage = () => {
  const [isRateLimited, setRateLimited] = useState(true);
  const [loading,setLoading] = useState(true)

  useEffect(()=>{
    const fetchNotes = async()=>{
      try{
        const res = await fetch("http://localhost:5000/api/notes");

  return(
   <div className="min-h-screen">
      <Navbar />

      {isRateLimited && <RateLimitedUI />}
    </div>
  );
};
export default HomePage;
