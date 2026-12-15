import { ScrollViewStyleReset } from 'expo-router/html';
import { type PropsWithChildren } from 'react';

/**
 * HTML base de la versión web (solo se usa al exportar la web). Agrega el idioma, el título y las etiquetas de vista
 * previa: lo que muestran LinkedIn, WhatsApp y otros sitios cuando alguien comparte el link de la demo.
 */
const SITIO = 'https://kinetia.pages.dev';
const TITULO = 'Kinetia · Rutinas de fuerza para baile urbano con IA';
const DESCRIPCION = 'Kinetia arma tu rutina con IA, siempre dentro de límites seguros. ' +
  'Proyecto de título de Karla Acuña Bravo · Duoc UC.';

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta name="description" content={DESCRIPCION} />
        <meta name="theme-color" content="#2B1A47" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_CL" />
        <meta property="og:site_name" content="Kinetia" />
        <meta property="og:url" content={`${SITIO}/`} />
        <meta property="og:title" content={TITULO} />
        <meta property="og:description" content={DESCRIPCION} />
        <meta property="og:image" content={`${SITIO}/vista-previa.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Kinetia: arma tu rutina con IA, siempre dentro de límites seguros." />
        <meta name="twitter:card" content="summary_large_image" />
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}
