import Document, { Html, Head, Main, NextScript } from 'next/document'
export default class MyDocument extends Document {
  render(){
    return (
      <Html lang="fa" dir="rtl">
        <Head>
          <link rel="manifest" href="/manifest.json" />\n          <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet" />
          <meta name="theme-color" content="#fdfcf9" />
          <link rel="icon" href="/favicon.ico" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
