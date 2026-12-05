import { FirebaseProvider } from "../../pkg/notification/firebase.js";
import { NodeMailerProvider } from "../../pkg/notification/nodeMailer.js";
import serviceAccount from "../config/firebase-serviceAccount.json" with { type: "json" };
import type admin from "firebase-admin";
import config from "../config/config.js";

export const nodeMailerProvider = new NodeMailerProvider({
  user: config.nodeMailer.email,
  pass: config.nodeMailer.password,
  fromName: "Social Media App",
  fromEmail: config.nodeMailer.email,
  service: "gmail",
});

export const firebaseProvider = new FirebaseProvider(
  serviceAccount as admin.ServiceAccount,
);
