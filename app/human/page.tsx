"use client"
import { supabase } from "../../lib/supabase"
import { useState, useEffect } from "react"

interface Human {
  id: number;
  name: string;
}

export default function Sensor() {
  const [humanList, setHumanList] = useState<Human[]>([]);
  const [name, setName] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);



  const addHuman = async () => {
    console.log("start")
    if (name.trim() === "") {
      alert("文字を入力してください");
      return;
    }
    setLoading(true);
    const { error } = await supabase
      .from("human")
      .insert({ name: name })
    if (error) {
      console.error(error);
      return;
    }
    setName("");
    getHuman();
    setLoading(false);
  }
  const getHuman = async () => {
    setLoading(true); const { data, error } = await supabase
      .from("human")
      .select("*");

    if (error) {
      console.error(error);
      return;
    }
    console.log(data)

    setHumanList(data)
    setLoading(false);
  }

  useEffect(() => {
    getHuman();

  }, [])

  return (
    <div>
      <button onClick={addHuman} className="bg-green-300 p-10 text-black text-xl hover:cursor-pointer mr-10">Insert!</button>
      <button onClick={getHuman} className="bg-blue-300 p-10 text-black text-xl hover:cursor-pointer">Get!</button>
      <br />
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="bg-white text-black" />
      {loading ? (
        <h1>nowLoading...</h1>
      ) : (
        humanList.map((human) => {
          let color = "text-white";
          if (human.id % 10 === 0) {
            color = "text-red-300";
          } else {
            color = "text-white";
          }
          return (<p key={human.id} className={color}>{human.id}:{human.name}</p>)
        })
      )}

    </div>
  )
}