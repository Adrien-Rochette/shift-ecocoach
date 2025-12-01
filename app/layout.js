import "./globals.css";

export const metadata = {
    title: "EcoCoach Shift – Same AI, greener life",
    description:
        "Use AI as your personal eco-coach to make greener choices as a student: move cleaner, buy smarter, waste less.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body>{children}</body>
        </html>
    );
}
