import { useCallback, useEffect, useState } from "react";
import {
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithPopup,
    signOut,
} from "firebase/auth";
import { auth } from "../firebase";
import { loginErrorMessage } from "../utils/errors";

// The logged-in user, and how to log in and out.
export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(
        () =>
            onAuthStateChanged(auth, (nextUser) => {
                setUser(nextUser);
                setLoading(false);
            }),
        [],
    );

    const login = useCallback(async () => {
        setError("");
        const provider = new GoogleAuthProvider();
        // Always ask which Google account to use.
        provider.setCustomParameters({ prompt: "select_account" });
        try {
            await signInWithPopup(auth, provider);
        } catch (err) {
            setError(loginErrorMessage(err));
        }
    }, []);

    const logout = useCallback(() => signOut(auth), []);

    return { user, loading, error, login, logout };
};
