import React, { useEffect } from 'react';
import Pusher from 'pusher-js';

function App() {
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
        <div>
            <h1>Aplicación en tiempo real con Pusher</h1>
        </div>
    );
}

export default App;