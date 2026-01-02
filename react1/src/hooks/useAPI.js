import { useState, useEffect } from "react";
import axios from "axios";

export default function useAPI(url) {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get(url).then(res => setData(res.data));
  }, [url]);

  return data;
}


