import "./style.css";
export const metadata = { title: "PRIMARY PARTS", description: "Подбор автозапчастей с заботой о вас" };
export default function RootLayout({children}) {
  return <html lang="ru"><body>{children}</body></html>;
}