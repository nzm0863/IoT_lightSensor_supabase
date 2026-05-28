"use client"
import { useState, useEffect } from "react"

export default function Sensor() {
  const [message, setMessage] = useState<string>("");

  const delay = (ms: number) =>
  new Promise(resolve => setTimeout(resolve, ms));
  useEffect(() => {
    const fetchData = async () => {
      await delay(1000);
      const res = await fetch("http://localhost:3000/api/hello");
      const data = await res.json();

      setMessage(data.message);
    };
    fetchData();
  }, []);

  if (!message) {
    return <h1>loading...</h1>;
  }

  return <h1>{message}</h1>
}