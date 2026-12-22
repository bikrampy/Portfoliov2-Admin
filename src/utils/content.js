// The only file that reads and writes the portfolio content in Firestore. It is
// all in one document, portfolio/content, so the public site needs just one
// read per visit.
import {
    doc,
    getDoc,
    runTransaction,
    updateDoc,
} from "firebase/firestore/lite";
import { db } from "../firebase";

const contentRef = () => doc(db, "portfolio", "content");

// The saved content, or null if nothing has been imported yet.
export const loadContent = async () => {
    const snapshot = await getDoc(contentRef());
    return snapshot.exists() ? snapshot.data() : null;
};

// Saves the first version of the content. If there already is some, it is kept
// and returned instead, so an import can never overwrite your edits.
export const createContent = (content) =>
    runTransaction(db, async (transaction) => {
        const snapshot = await transaction.get(contentRef());
        if (snapshot.exists()) return snapshot.data();
        transaction.set(contentRef(), content);
        return content;
    });

// Replaces one part of the content, e.g. "skills". The other parts stay as they
// are.
export const savePart = (part, value) =>
    updateDoc(contentRef(), { [part]: value });
