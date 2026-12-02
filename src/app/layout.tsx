import type { ReactNode } from "react";

const RootLayout = ({ children }: { children: ReactNode; }) => {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        background: "#090B0F" 
      }}>
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
