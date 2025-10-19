import { useEffect, useState } from "react";
import { AiFillAlert } from "react-icons/ai"
import { FaFacebook } from "react-icons/fa"


function App() {
  const [count, setCount] = useState(0)
  const [list, setList]= useState([]);
  const sortList = list.slice(0, 10);

  const apiUrl = "https://jsonplaceholder.typicode.com/todos"

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(apiUrl);
      const result = await response.json();
      setList(result)
    }
    fetchData()
  }, [])

  return (
    <div className="grid place-content-center h-screen">
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <span className="ml-5">{count}</span>
      <ul className="list-disc">
        {
          sortList.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))
        }
      </ul>
    </div>
  )
}

export default App
