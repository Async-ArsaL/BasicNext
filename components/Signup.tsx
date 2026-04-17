"use client";

import { LabelledInput } from "./LabelledInput";
import { useState } from "react";
// import { useRouter } from "next/navigation";
import axios from "axios";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    // const router = useRouter();


    return (
        <div className="h-screen flex justify-center items-center">
            <div className="max-w-sm p-6 border border-gray-200 rounded-lg shadow">

                <div className="text-3xl font-extrabold text-center">
                    Sign up
                </div>

                <div className="pt-4">
                    <LabelledInput
                        label="Username"
                        placeholder="abc@gmail.com"
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <LabelledInput
                        label="Password"
                        type="password"
                        placeholder="123456"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button
                        onClick={async () => {
                            await axios.post("/api/user", {
                                username,
                                password,
                            });
                            // router.push("/");
                        }}
                        type="button"
                        className="mt-6 w-full text-white bg-gray-800 rounded-lg px-5 py-2.5"
                    >
                        Sign up
                    </button>
                </div>

            </div>
        </div>
    );
}