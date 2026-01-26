import axios from "axios";
import crypto from "crypto";

const BILLPLZ_API_URL = process.env.BILLPLZ_SANDBOX === "true"
    ? "https://www.billplz-sandbox.com/api/v3"
    : "https://www.billplz.com/api/v3";

const API_KEY = process.env.BILLPLZ_API_KEY;
const X_SIGNATURE_KEY = process.env.BILLPLZ_X_SIGNATURE_KEY;
const COLLECTION_ID = process.env.BILLPLZ_COLLECTION_ID;

export const createBill = async (data: {
    email: string;
    name: string;
    amount: number; // in cents
    callback_url: string;
    redirect_url: string;
    description: string;
    mobile?: string;
}) => {
    const auth = Buffer.from(`${API_KEY}:`).toString("base64");

    const response = await axios.post(
        `${BILLPLZ_API_URL}/bills`,
        {
            collection_id: COLLECTION_ID,
            email: data.email,
            name: data.name,
            amount: Math.round(data.amount * 100), // convert to cents
            callback_url: data.callback_url,
            redirect_url: data.redirect_url,
            description: data.description,
            mobile: data.mobile,
            deliver: true
        },
        {
            headers: {
                Authorization: `Basic ${auth}`,
                "Content-Type": "application/json",
            },
        }
    );

    return response.data;
};

export const verifyXSignature = (data: any, signature: string) => {
    // Billplz documentation: signature is hmac sha256 of the concatenated string of elements
    // The string is composed of sorted keys and values
    const keys = Object.keys(data).filter(k => k !== "x_signature").sort();
    const sourceString = keys.map(k => `${k}${data[k]}`).join("|");

    const hmac = crypto.createHmac("sha256", X_SIGNATURE_KEY!);
    hmac.update(sourceString);
    const expectedSignature = hmac.digest("hex");

    return expectedSignature === signature;
};
