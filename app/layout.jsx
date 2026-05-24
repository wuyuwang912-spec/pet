import "./globals.css";

export const metadata = {
  title: "萌爪洗护馆 | 高端宠物洗护美容与养护托管",
  description:
    "萌爪洗护馆提供宠物洗护美容、精细毛发护理、驱虫除菌、寄养托管与基础健康护理。"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
