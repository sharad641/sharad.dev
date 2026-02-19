
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push } from "firebase/database";
import * as dotenv from 'dotenv';
dotenv.config();

const firebaseConfig = {
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID
};

console.log("Initializing Firebase with:", firebaseConfig.projectId);

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const seedTestimonial = async () => {
    try {
        const testimonialRef = ref(database, 'testimonials');
        await push(testimonialRef, {
            userId: "seed-user-123",
            projectId: "proj-001",
            projectTitle: "E-Commerce Platform Redesign",
            rating: 5,
            text: "Sharad exceeded our expectations. The new platform is blazing fast and the conversion rate has increased by 40% in just two weeks. Highly recommended!",
            displayName: "Sarah Jenkins",
            photoURL: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            showName: true,
            showPhoto: true,
            status: "Approved", // Auto-approved for demo
            submittedAt: new Date().toISOString(),
            approvedAt: new Date().toISOString(),
            approvedBy: "ADMIN"
        });
        console.log("Successfully seeded approved testimonial!");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding testimonial:", error);
        process.exit(1);
    }
};

seedTestimonial();
