// Vercel turns this file into the address /api/sign-upload. While developing,
// vite-plugin-api.js does the same.
import process from "node:process";
import { signUpload } from "../server/signUpload.js";

export const POST = (request) => signUpload(request, process.env);
