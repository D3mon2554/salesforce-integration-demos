import "../lib/css/bundle.scss";

function MyApp({ Component, pageProps: { ...pageProps } }) {
  


  return (
    <>

      <main>
      

        <Component {...pageProps} />

        
      </main>


    </>
  );
}

export default MyApp;
