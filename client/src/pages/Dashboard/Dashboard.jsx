// import React, { useState } from "react";
// import "./Dashboard.css";

// const Dashboard = () => {
//   const [activeTab, setActiveTab] = useState("home");

//   const handleLogout = () => {
//     window.location.href = "/logout";
//   };

//   return (
//     <div className="dashboard-container">
//       <div className="top-bar">
//         <button onClick={() => setActiveTab("send")}>Send</button>
//         <button onClick={() => setActiveTab("receive")}>Receive</button>
//         <button className="logout-button" onClick={handleLogout}>Logout</button>
//       </div>
//       <main className="main-content">
//         {activeTab === "home" && (
//           <div>
//             <h1 className="home1">Welcome to the Dashboard</h1>
//             <p className="home2">Select an option from the top bar.</p>
//           </div>
//         )}
//         {activeTab === "send" && (
//           <div>
//             <h1 className="send1">Send</h1>
//             <form class="form">
//               <label className="sendl1">Price:</label>
//               <input type="number" placeholder="Enter price" />
//               <label className="sendl2">Username:</label>
//               <input type="text" placeholder="Enter username" />
//               <button type="submit">Send</button>
//             </form>
//           </div>
//         )}
//         {activeTab === "receive" && (
//           <div>
//             <h1 className="send1">Receive</h1>
//             <form class="form">
//               <label className="sendl1">Amount:</label>
//               <input type="number" placeholder="Enter amount" />
//               <label className="sendl2">Email:</label>
//               <input type="email" placeholder="Enter email" />
//               <label className="sendl2">Message:</label>
//               <input type="text" placeholder="Enter message" />
//               <button type="submit">Send</button>
//             </form>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default Dashboard;



// import React, { useState } from "react";
// import "./Dashboard.css";
// import userImage from "./user.jpg";

// const Dashboard = () => {
//   const [activeTab, setActiveTab] = useState(null);
  
//   const toggleTab = (tab) => {
//     setActiveTab(activeTab === tab ? null : tab);
//   };

//   return (
//     <div className="dashboard-container">
//       <div className="left-panel">
//         <img src={userImage} alt="User" className="user-image" />
//         <h2 className="user-name">Unknown</h2>
//         <div className="money">
//             <p className="money-info1">Balance: $1000</p>
//             <p className="money-info2">Transactions: $300</p>
//         </div>
//       </div>
//       <div className="right-panel">
//         <div className="top-bar">
//           <button onClick={() => toggleTab("send")}>Send</button>
//           <button onClick={() => toggleTab("receive")}>Receive</button>
//         </div>
//         <main className="main-content">
//           {activeTab === "send" && (
//             <div className="dropdown-form">
//               <h1 className="send1">Send</h1>
//               <form className="form">
//                 <label className="sendl1">Price:</label>
//                 <input type="number" placeholder="Enter price" />
//                 <label className="sendl2">Username:</label>
//                 <input type="text" placeholder="Enter username" />
//                 <button type="submit">Send</button>
//               </form>
//             </div>
//           )}
//           {activeTab === "receive" && (
//             <div className="dropdown-form">
//               <h1 className="send1">Receive</h1>
//               <form className="form">
//                 <label className="sendl1">Amount:</label>
//                 <input type="number" placeholder="Enter amount" />
//                 <label className="sendl2">Email:</label>
//                 <input type="email" placeholder="Enter email" />
//                 <label className="sendl2">Message:</label>
//                 <input type="text" placeholder="Enter message" />
//                 <button type="submit">Receive</button>
//               </form>
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;


import React, { useState } from "react";
import "./Dashboard.css";
import userImage from "./user.jpg";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("send"); // Default to 'send' form

  const toggleTab = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="dashboard-container">
      <div className="left-panel">
        <img src={userImage} alt="User" className="user-image" />
        <h2 className="user-name">Unknown</h2>
        <div className="money">
            <p className="money-info1">Balance: $1000</p>
            <p className="money-info2">Transactions: $300</p>
        </div>
      </div>
      <div className="right-panel">
        <div className="top-bar">
          <button onClick={() => toggleTab("send")} className={activeTab === "send" ? "active" : ""}>Send</button>
          <button onClick={() => toggleTab("receive")} className={activeTab === "receive" ? "active" : ""}>Receive</button>
        </div>
        <main className="main-content">
          {activeTab === "send" && (
            <div className="dropdown-form">
              <h1 className="send1">Send</h1>
              <form className="form">
                <label className="sendl1">Price:</label>
                <input type="number" placeholder="Enter price" />
                <label className="sendl2">Username:</label>
                <input type="text" placeholder="Enter username" />
                <button type="submit">Send</button>
              </form>
              {/* <button onClick={() => toggleTab("receive")} className="switch-button">Go to Receive</button> */}
            </div>
          )}
          {activeTab === "receive" && (
            <div className="dropdown-form">
              <h1 className="send1">Receive</h1>
              <form className="form">
                <label className="sendl1">Amount:</label>
                <input type="number" placeholder="Enter amount" />
                <label className="sendl2">Email:</label>
                <input type="email" placeholder="Enter email" />
                <label className="sendl2">Message:</label>
                <input type="text" placeholder="Enter message" />
                <button type="submit">Receive</button>
              </form>
              {/* <button onClick={() => toggleTab("send")} className="switch-button">Go to Send</button> */}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
