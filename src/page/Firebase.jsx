// src/Firebase.js (Example of importing the database)

import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore"; // Example Firestore functions

function Firebase() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "product"));
      const list = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setData(list);
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1>Data from Firebase:</h1>
      <ul>
        {data.map((item, index) => (
          <>
            <li key={`${item.id}-title-${index}`}>{item.title}</li>
            <img key={`${item.id}-image-${index}`} src={item.image}></img>
          </>
        ))}
      </ul>
    </div>
  );
}

export default Firebase;
