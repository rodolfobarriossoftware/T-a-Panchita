import React from 'react';
import PropTypes from 'prop-types';
import { Container } from '@mui/material';
import { Toaster } from 'react-hot-toast';
//import newHeader from './newHeader';
import { Footer } from './Footer';

Layout.propTypes = { 
  children: PropTypes.node.isRequired,
  message: PropTypes.string,  // Asegúrate de que `message` esté en las props
};

Layout.propTypes = { children: PropTypes.node.isRequired };

export function Layout({ children }) {
    <></>
  return (
    <>
      <newHeader />
      <Container
        maxWidth="xl"
        style={{ paddingTop: '1rem', paddingBottom: '4.5rem' }}
      >
        <Toaster position="top-center" />
        {children}
      </Container>
      <Footer />
    </>
  );
}

