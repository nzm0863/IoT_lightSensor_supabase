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
  const [checkedList, setCheckedList] = useState<number[]>([]);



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
      setLoading(false);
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
      setLoading(false);
      return;
    }
    console.log(data)

    setHumanList(data)
    setLoading(false);
  }
  const deleteHuman = async () => {
    setLoading(true);
    const { error } = await supabase
      .from("human")
      .delete()
      .in("id", checkedList)
    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }
    await getHuman();
    setLoading(false);
  }

  const allCheck=()=>{
    // setCheckedList(()=>)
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
      <button onClick={() => deleteHuman()} className="bg-red-500 p-4 m-4">delete</button>
      <button onClick={() => deleteHuman()} className="bg-red-500 p-4 m-4">allCheck</button>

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

          return (
            <div key={human.id}>

              <p key={human.id} className={color}>
                <input type="checkbox" id={`human-${human.id}`} checked={checkedList.includes(human.id)} onChange={(e) => {
                  if (e.target.checked) {
                    setCheckedList([
                      ...checkedList, human.id
                    ])
                  } else {
                    setCheckedList(
                      checkedList.filter((id) => id !== human.id)
                    )
                  }
                }} />
                <label htmlFor={`human-${human.id}`}>
                  {human.id}:{human.name}
                </label>
              </p>

            </div>
          )
        })
      )}


    </div>
  )
}