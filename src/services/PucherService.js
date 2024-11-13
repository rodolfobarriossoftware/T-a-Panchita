import React, { useState, useEffect } from "react";
import Pusher from "pusher-js";

export default function PusherService() {
    const [message, setMessage] = useState('');  // Definir el estado 'message'

    useEffect(() => {
        const pusher = new Pusher('YOUR_APP_KEY', {
            cluster: 'us2',
        });

        const channel = pusher.subscribe('my-channel');
        
        // Manejo de diferentes eventos
        channel.bind('my-event', (data) => {
            setMessage(data.message);  // Usar 'setMessage' para actualizar el estado
        });

        channel.bind('another-event', (data) => {
            // Maneja otro evento de forma diferente
            console.log(data);
        });

        // Cleanup
        return () => {
            channel.unbind_all();
            channel.unsubscribe();
        };
    }, []);  // Solo se ejecuta una vez cuando el componente se monta

    return (
        <div>
            <p>{message}</p>  {/* Muestra el mensaje recibido */}
        </div>
    );
}
