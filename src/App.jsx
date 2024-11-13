import React, { useEffect } from 'react';
import Pusher from 'pusher-js';
import { appTheme } from './themes/theme';
import { Layout } from './components/Layout/Layout';
import { Outlet } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';

export default function App() {
    useEffect(() => {
        // Configuración de Pusher
        const pusher = new Pusher('7a531cbaf07da80a512d', {
            cluster: 'us2'
        });

        // Suscribirse al canal y evento
        const channel = pusher.subscribe('my-channel');
        channel.bind('my-event', (data) => {
            // Muestra un mensaje de alerta cuando se recibe el evento
            alert(`Received message: ${data.message}`);
        });

        // Limpieza del evento cuando el componente se desmonta
        return () => {
            channel.unbind_all();  // Desvincula todos los eventos
            channel.unsubscribe();  // Desuscribe del canal
        };
    }, []);  // Solo se ejecuta una vez cuando el componente se monta

    return (
        <ThemeProvider theme={appTheme}>
            <CssBaseline enableColorScheme />
            <Layout>
                {/* Componente de enrutamiento para renderizar el contenido correspondiente */}
                <Outlet /> 
            </Layout>
        </ThemeProvider>
    );
}


