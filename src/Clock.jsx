
import React, { useEffect, useState} from "react";
import { format } from "date-fns";

const Clock = () => {
    const [currentTime, setCurrentTime] = useState(new Date());


useEffect (()=> {
    const timer = setInterval(() => {
        setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
}, []);

const formattedDate = format(currentTime, "EEEE, MMMM do yyyy");
const formattedTime = format(currentTime, "HH:mm:ss");

return (
    <div style={styles.container}>
        <div style={styles.clockCard}>
            <h2 style={styles.date}>{formattedDate}</h2>
            <h1 style={styles.time}>{formattedTime}</h1>
        </div>
    </div>
);
};
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #fdfdfa, #bb9ed8)",
    fontFamily: "Arial, sans-serif",
  },
  clockCard: {
    padding: "30px 50px",
    borderRadius: "20px",
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    textAlign: "center",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
  },
  date: {
    color: "#ffffff",
    fontSize: "1.2rem",
    marginBottom: "10px",
  },
  time: {
    color: "#ffffff",
    fontSize: "3rem",
    letterSpacing: "2px",
  },
};

export default Clock;