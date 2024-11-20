import React from 'react';
import PropTypes from 'prop-types';
import { Container, Snackbar, Alert } from '@mui/material';
import { Toaster } from 'react-hot-toast';
import Header from './Header';
import { Footer } from './Footer';

Layout.propTypes = { 
  children: PropTypes.node.isRequired,
  message: PropTypes.string,  // Asegúrate de que `message` esté en las props
};

export function Layout({ children, message }) {
  return (
    <>
      <Header />
      <Container
        maxWidth="xl"
        style={{ paddingTop: '1rem', paddingBottom: '4.5rem' }}
      >
        <Toaster position="top-center" />
        {children}

        {/* Mostrar un Snackbar si hay un mensaje */}
        {message && (
          <Snackbar
            open={Boolean(message)}
            autoHideDuration={3000} // Duración en milisegundos
            onClose={() => {}} // Cierra el Snackbar
          >
            <Alert severity="info" sx={{ width: '100%' }}>
              {message}
            </Alert>
          </Snackbar>
        )}
      </Container>
      <Footer />
    </>
  );
}

