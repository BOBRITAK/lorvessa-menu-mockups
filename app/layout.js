import "./globals.css";

export const metadata = {
  title: "Lorvessa — макеты меню",
  description: "Варианты главного меню мода Lorvessa"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet" /><link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400..700,0..1,-50..200" rel="stylesheet" /><link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,400..800&display=swap" rel="stylesheet" /></head><body>{children}</body>
    </html>
  );
}







