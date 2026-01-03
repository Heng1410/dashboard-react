// src/utils/firestoreHelpers.js
import {
  collection,
  getDocs,
  query,
  limit,
  startAfter,
} from "firebase/firestore";
import { db } from "../firebase";

const cache = {};

export const fetchPaginated = async (
  key,
  collectionName,
  pageSize = 6,
  lastDoc = null
) => {
  if (cache[key] && !lastDoc) return cache[key];

  let q = query(collection(db, collectionName), limit(pageSize));
  if (lastDoc) {
    q = query(collection(db, collectionName), startAfter(lastDoc), limit(pageSize));
  }

  const snap = await getDocs(q);
  const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));

  const result = {
    data,
    lastDoc: snap.docs[snap.docs.length - 1],
  };

  if (!lastDoc) cache[key] = result;
  return result;
};
