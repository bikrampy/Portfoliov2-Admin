// Turns Firebase error codes into messages that say what to do.

const LOGIN_MESSAGES = {
    // You closed the window yourself, so there is nothing to report.
    "auth/popup-closed-by-user": "",
    "auth/cancelled-popup-request": "",
    "auth/popup-blocked":
        "Your browser blocked the login window. Allow pop-ups for this page and try again.",
    "auth/unauthorized-domain":
        "This address isn't allowed to log in yet. Add it in Firebase: Authentication > Settings > Authorized domains.",
    "auth/operation-not-allowed":
        "Google login is off. Turn it on in Firebase: Authentication > Sign-in method.",
    "auth/configuration-not-found":
        "Login isn't set up yet. Open Authentication in Firebase and turn on Google.",
    "auth/network-request-failed":
        "Couldn't reach Google. Check your connection and try again.",
};

const CONTENT_MESSAGES = {
    "permission-denied":
        "Firestore refused this. Check that firestore.rules is published in Firebase with your user ID in it.",
    "not-found":
        "Firestore isn't set up yet. Create the database in Firebase: Firestore Database > Create database.",
    unavailable: "Couldn't reach Firestore. Check your connection and try again.",
    "resource-exhausted":
        "Today's free Firestore limit is used up. It resets within a day.",
};

const messageFrom = (messages, error) =>
    messages[error?.code] ??
    `Something went wrong (${error?.code ?? error?.message ?? "unknown error"}).`;

export const loginErrorMessage = (error) => messageFrom(LOGIN_MESSAGES, error);

export const contentErrorMessage = (error) =>
    messageFrom(CONTENT_MESSAGES, error);
