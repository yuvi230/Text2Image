import { createContext, useEffect, useState } from "react";
import axios from 'axios'
import { toast } from "react-toastify";
import {useNavigate} from 'react-router-dom'

export const AppContext = createContext();

const AppContextProvider = (props) => {
   const [user, setUser] = useState(null);
   const [showLogin, setShowLogin] = useState(true);
   const [token,setToken]=useState(localStorage.getItem('token'))
   const [credit, setCredits] = useState(false);
   const navigate = useNavigate();
   const backendUrl = import.meta.env.VITE_BACKEND_URL;
   const loadingCredits = async () => {
      try {
         const { data } =await axios.get(backendUrl + '/api/user/credits', {
            headers: {
               Authorization: `Bearer ${token}`
            }
         })
         
         if (data.success) {
            setCredits(data.credits)
            setUser(data.user)
         }
      } catch (error) {
         console.log(error)
         toast.error(error.message)
      }
   }

   const generateImage = async (prompt) => {
      try {
         const { data } = await axios.post(
            backendUrl + '/api/image/generate-image',
            { prompt },
            {
               headers: {
                  Authorization: `Bearer ${token}`  // ✅ Correct auth header
               }
            }
         );

         console.log("API image response:", data.image); // ✅ Updated to match backend

         if (data.success) {
            loadingCredits();  // ✅ Refresh credits

            // ✅ Directly return the base64 image string
            if (data.image.startsWith("data:image")) {
               return data.image;
            }

            // ⚠️ If backend ever changes format
            if (data.image.length > 100 && !data.image.startsWith("http")) {
               return `data:image/png;base64,${data.image}`;
            }

            // ⚠️ If backend returns a relative file path
            return backendUrl + data.image;
         } else {
            toast.error(data.message);
            loadingCredits();

            if (data.creditBalance === 0) {
               navigate('/buyCredit');
            }

            return null;
         }
      } catch (error) {
         toast.error(error.response?.data?.message || error.message);
         return null;
      }
   };

   const logout = () => {
      localStorage.removeItem('token')
      setToken('')
      setUser(null)
   }

   useEffect(() => {
      if (token) {
         loadingCredits();
      }
   },[token])
   const value = { user, setUser, showLogin, setShowLogin, generateImage, backendUrl,token,setCredits,setToken,credit,loadingCredits,logout};

   return (
      <AppContext.Provider value={value}>
         {props.children}
      </AppContext.Provider>
   )
}
export default AppContextProvider;