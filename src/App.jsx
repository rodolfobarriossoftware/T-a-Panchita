// App.jsx
import React, { useEffect } from 'react';
import Pusher from 'pusher-js';
import { appTheme } from './themes/theme';
import { Layout } from './components/Layout/Layout';
import { Outlet } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';

export default function App() {
    useEffect(() => {
        // Configuración de Pusher
        const pusher = new Pusher('552b38853a6abd38d646', {
            cluster: 'us2'
        });

        // Suscribirse a un canal y evento
        const channel = pusher.subscribe('my-channel');
        channel.bind('my-event', (data) => {
            alert(`Received message: ${data.message}`);
        });

        // Limpieza
        return () => {
            channel.unbind_all();
            channel.unsubscribe();
        };
    }, []);

    return (
        <ThemeProvider theme={appTheme}>
            <CssBaseline enableColorScheme />
            <Layout>
                {/* Componente de enrutamiento */}
                <Outlet /> 
                {/* Agregar contenido adicional relacionado con Pusher */}
                <div>
                    <h1>Aplicación en tiempo real con Pusher</h1>
                </div>
            </Layout>
        </ThemeProvider>
    );
}


