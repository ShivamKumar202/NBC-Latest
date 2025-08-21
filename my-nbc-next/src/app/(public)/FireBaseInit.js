'use client';

import { generateToken, initFirebase } from "public/firebaseObj";
import { useEffect } from "react";

const FireBaseInit = () => {
    useEffect(() => {
        const setup = async () => {
            const messaging = await initFirebase();
            if (messaging) {
                await generateToken(messaging);
            }
        };

        setup();
    }, []);
    return null;
};

export default FireBaseInit;