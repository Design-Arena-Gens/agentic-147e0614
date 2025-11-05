export const metadata = {
  title: 'Self-Love Journal for Women - KDP Blueprint',
  description: '30 Days of Daily Affirmations, Guided Prompts, and Self-Care Exercises',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
