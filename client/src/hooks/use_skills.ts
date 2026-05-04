import { useEffect, useState } from "react";
import type { Skill } from "../types";
import toast from "react-hot-toast";
import axios from "axios";

// const useSkills = () => {
//   const [skills, setSkills] = useState<Skill[]>([]);
//   const [loading, setLoading] = useState(true);

//   const fetchSkills = async () => {
//     try {
//       const res = await axios.get("/skills");
//       setSkills(res.data);
//     } catch (err) {
//       toast.error("Failed to get skills");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchSkills();
//   }, []);

//   return { refetch: fetchSkills, skills, loading };
// };

// export default useSkills;
