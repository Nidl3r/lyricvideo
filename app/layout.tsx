import './globals.css'
export const metadata = { title: 'LyricVideo' }
export default function RootLayout({children}:{children:React.ReactNode}){
  return (
    <html lang="en">
      <body className="min-h-screen bg-bg text-text">
        <div className="max-w-6xl mx-auto p-6">{children}</div>
      </body>
    </html>
  )
}
