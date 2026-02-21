/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/set-state-in-effect */
// /* eslint-disable react-refresh/only-export-components */
// /* eslint-disable react-hooks/set-state-in-effect */
// // import React, { createContext, useEffect, useState } from 'react'
// // // eslint-disable-next-line react-refresh/only-export-components
// // export const userDataContext = createContext();
// // import axios from "axios";

// // function UserContext({children}) {
// //     const serverUrl = "http://localhost:8000";
// //     const [userData, setUserData] = useState(null);

// //     const handleCurrentUser = async () => {
// //         try {
// //             const result = await axios.get(`${serverUrl}/api/user/current`
// //                 , {withCredentials : true})

// //             setUserData(result.data);
// //             console.log(result.data);

// //         } catch (error) {
// //             console.log(error)
// //         }
// //     }

// //     useEffect(() => {
// //         handleCurrentUser()
// //     }, [])

// //     const value = {
// //         serverUrl, userData, setUserData
// //     }
// //   return (
// //     <div>
// //         <userDataContext.Provider value={value}>
// //             {children}
// //         </userDataContext.Provider>
// //     </div>
// //   )
// // }

// // export default UserContext


// import React, { createContext, useEffect, useState } from "react";
// import axios from "axios";

// export const userDataContext = createContext();

// function UserContext({ children }) {

//   const serverUrl = "http://localhost:8000";

//   const [userData, setUserData] = useState(null);

//   // For Customize flow
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [backendImage, setBackendImage] = useState(null);

//   // ================= GET CURRENT USER =================
//   const handleCurrentUser = async () => {
//     try {
//       const result = await axios.get(
//         `${serverUrl}/api/user/me`,
//         { withCredentials: true }
//       );

//       setUserData(result.data);
//     } catch (error) {
//       console.log(error);
//       setUserData(null);
//     }
//   };

//   useEffect(() => {
//     handleCurrentUser();
//   }, []);

//   const value = {
//     serverUrl,
//     userData,
//     setUserData,
//     selectedImage,
//     setSelectedImage,
//     backendImage,
//     setBackendImage,
//   };

//   return (
//     <userDataContext.Provider value={value}>
//       {children}
//     </userDataContext.Provider>
//   );
// }

// export default UserContext;


// import React, { createContext, useEffect, useState } from "react";
// import axios from "axios";

// export const userDataContext = createContext();

// function UserContext({ children }) {
//   const serverUrl = "http://localhost:8000";

//   const [userData, setUserData] = useState(null);
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [backendImage, setBackendImage] = useState(null);
//   const [loading, setLoading] = useState(true); // ✅ important

//   const handleCurrentUser = async () => {
//     try {
//       const result = await axios.get(
//         `${serverUrl}/api/user/current`,
//         { withCredentials: true }
//       );

//       setUserData(result.data);
//     } catch (error) {
//       setUserData(null);
//     } finally {
//       setLoading(false); // ✅ prevents instant redirect
//     }
//   };

//   const getGeminiResponse = async (command) => {
//     try {
//       const result = await axios.post(
//         `${serverUrl}/api/user/asktoassistant`,
//         { command },
//         { withCredentials: true }
//       );

//       return result.data;
//     } catch (error) {
//       console.log(error);
//       return null;
//     }
//   };

//   useEffect(() => {
//     handleCurrentUser();
//   }, []);

//   const value = {
//     serverUrl,
//     userData,
//     setUserData,
//     selectedImage,
//     setSelectedImage,
//     backendImage,
//     setBackendImage,
//     getGeminiResponse,
//     loading
//   };

//   return (
//     <userDataContext.Provider value={value}>
//       {children}
//     </userDataContext.Provider>
//   );
// }

// export default UserContext;


/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/set-state-in-effect */
// /* eslint-disable react-refresh/only-export-components */
// /* eslint-disable react-hooks/set-state-in-effect */
// // import React, { createContext, useEffect, useState } from 'react'
// // // eslint-disable-next-line react-refresh/only-export-components
// // export const userDataContext = createContext();
// // import axios from "axios";

// // function UserContext({children}) {
// //     const serverUrl = "http://localhost:8000";
// //     const [userData, setUserData] = useState(null);

// //     const handleCurrentUser = async () => {
// //         try {
// //             const result = await axios.get(`${serverUrl}/api/user/current`
// //                 , {withCredentials : true})

// //             setUserData(result.data);
// //             console.log(result.data);

// //         } catch (error) {
// //             console.log(error)
// //         }
// //     }

// //     useEffect(() => {
// //         handleCurrentUser()
// //     }, [])

// //     const value = {
// //         serverUrl, userData, setUserData
// //     }
// //   return (
// //     <div>
// //         <userDataContext.Provider value={value}>
// //             {children}
// //         </userDataContext.Provider>
// //     </div>
// //   )
// // }

// // export default UserContext


// import React, { createContext, useEffect, useState } from "react";
// import axios from "axios";

// export const userDataContext = createContext();

// function UserContext({ children }) {

//   const serverUrl = "http://localhost:8000";

//   const [userData, setUserData] = useState(null);

//   // For Customize flow
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [backendImage, setBackendImage] = useState(null);

//   // ================= GET CURRENT USER =================
//   const handleCurrentUser = async () => {
//     try {
//       const result = await axios.get(
//         `${serverUrl}/api/user/me`,
//         { withCredentials: true }
//       );

//       setUserData(result.data);
//     } catch (error) {
//       console.log(error);
//       setUserData(null);
//     }
//   };

//   useEffect(() => {
//     handleCurrentUser();
//   }, []);

//   const value = {
//     serverUrl,
//     userData,
//     setUserData,
//     selectedImage,
//     setSelectedImage,
//     backendImage,
//     setBackendImage,
//   };

//   return (
//     <userDataContext.Provider value={value}>
//       {children}
//     </userDataContext.Provider>
//   );
// }

// export default UserContext;

import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const userDataContext = createContext();

function UserContext({ children }) {
  const serverUrl = "http://localhost:8000";

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleCurrentUser = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/user/current`,
        { withCredentials: true }
      );
      setUserData(result.data);
    } catch {
      setUserData(null);
    } finally {
      setLoading(false);
    }
  };

  const getGeminiResponse = async (command) => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/user/asktoassistant`,
        { command },
        { withCredentials: true }
      );
      return result.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  };

  useEffect(() => {
    handleCurrentUser();
  }, []);

  return (
    <userDataContext.Provider
      value={{
        userData,
        setUserData,
        serverUrl,
        getGeminiResponse,
        loading,
      }}
    >
      {children}
    </userDataContext.Provider>
  );
}

export default UserContext;
