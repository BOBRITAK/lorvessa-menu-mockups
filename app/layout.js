import "./globals.css";

export const metadata = {
  title: "Lorvessa — макеты меню",
  description: "Варианты главного меню мода Lorvessa"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

