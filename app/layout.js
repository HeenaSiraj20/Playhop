export const metadata = {
  title: 'PlayHop – Discover & Book Play Zones in Bangalore',
  description: 'Book Snow City, Wonderla, gaming zones, adventure parks and more across Bangalore.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ background: '#fff9f5', color: '#1a1a2e', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
