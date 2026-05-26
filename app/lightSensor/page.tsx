"use client"
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";



export default function About() {

  const [sensorValue, setSensorValue] = useState<{ time: number; light: number }[]>([]);

  useEffect(() => {
    const init = async () => {

      const { data, error } = await supabase
        .from("lightSensor")
        .select("*")
        .order("created_at", {
          ascending: true
        })
        .limit(30);

      if (error || !data) return;

      setSensorValue(
        data.map((prev) => ({
          time: new Date(prev.created_at).getTime(),
          light: prev.light,
        }))
      );
    }
    init();

    const interval = setInterval(async () => {

      const { data, error } = await supabase
        .from("lightSensor")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1);

      if (error || !data) {
        console.log(error);
        return;
      }

      const newValue = data[0].light;
      const newData = {
        time: Date.now(),
        light: newValue,
      };

      setSensorValue((prev) => {

        const next = [...prev, newData];

        if (next.length > 30) {
          next.shift();
        }

        return next;
      });

    }, 1000);



    return () => clearInterval(interval);
  }, []);


  return (
    <div>
      <div className="p-4">
        <div className="bg-zinc-800 p-6 rounded-xl">
          <h1 className="text-5xl font-bold">
            {sensorValue[sensorValue.length - 1]?.light}
          </h1>

          <p className="text-zinc-400 mt-2">
            Light Sensor
          </p>
        </div>
      </div>
      <LineChart
        width={600}
        height={300}
        data={sensorValue}
      >
        <Line
          type="linear"
          dataKey="light"
          dot={false}
          animationDuration={100}
          strokeWidth={2}
        />

        <XAxis
          dataKey="time"
          tick={false}
        />
        <YAxis domain={[0, 4095]} />
        <Tooltip />
      </LineChart>
    </div>
  )

}