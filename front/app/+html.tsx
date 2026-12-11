import { ScrollViewStyleReset } from "expo-router/html";
import type { PropsWithChildren } from "react";

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="fa">
      <head>
        {/* استانداردهای پایه */}
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
        />

        {/* SEO و Progressive Web App */}
        <meta name="theme-color" content="#ffffff" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="هام" />
        <meta
          name="description"
          content="سامانه مدیریت، نگهداری و مانیتورینگ ادوات سنگین و تجهیزات هیدرولیکی با پشتیبانی از اندروید و وب. مناسب برای صنایع عمرانی، معدنی و خدماتی در ایران."
        />
        <meta
          name="keywords"
          content="سامانه مدیریت تجهیزات, اپلیکیشن نگهداری ماشین‌آلات, ادوات سنگین, هیدرولیک, تعمیر و نگهداری, اپ مدیریت ناوگان, سیستم کنترل ماشین‌آلات, اپ اندروید, ایران, mobile app, hydraulics, heavy equipment management, fleet maintenance"
        />
        <meta property="og:title" content="هام - سامانه مدیریت ادوات سنگین" />
        <meta
          property="og:description"
          content="سامانه مدیریت، نگهداری و مانیتورینگ ادوات سنگین و تجهیزات هیدرولیکی با پشتیبانی از اندروید و وب. مناسب برای صنایع عمرانی، معدنی و خدماتی در ایران."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/images/icon.png" />

        {/* نماد و آیکون */}
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="48x48"
          href="/favicon-48x48.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Reset scroll behavior */}
        <ScrollViewStyleReset />

        {/* Autofill background fix */}
        <style>
          {`
  input,
  textarea,
  select {
    outline: none !important;
    border: none !important;
    box-shadow: none !important;
  }

  input:focus,
  textarea:focus,
  select:focus {
    outline: none !important;
    border: none !important;
    box-shadow: none !important;
  }

  input:-webkit-autofill {
    box-shadow: 0 0 0 1000px transparent inset !important;
    -webkit-box-shadow: 0 0 0 1000px transparent inset !important;
    background-color: transparent !important;
    -webkit-text-fill-color: #000 !important;
    transition: background-color 9999s ease-out;
  }
@font-face {
  font-family: 'Shabnam';
 src: url('/fonts/Shabnam.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

/* Shabnam Bold */
@font-face {
  font-family: 'Shabnam';
  src: url('/fonts/Shabnam-Bold.ttf') format('truetype');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

/* Shabnam Light */
@font-face {
  font-family: 'Shabnam';
  src: url('/fonts/Shabnam-Light.ttf') format('truetype');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
}
 

  
  `}
        </style>

        {/* عنوان سایت */}
        <title>هام</title>
      </head>

      <body>{children}</body>
    </html>
  );
}
