import {
    TransakWebView, Environments, Events, TransakConfig, EventTypes, Order,
  } from '@transak/react-native-sdk';
  
  function TransakWebViewIntegration() {
    const transakConfig = {
      apiKey: '4fcd6904-706b-4aff-bd9d-77422813bbb7', // (Required)
      environment: Environments.STAGING, // (Required)
      // .....
      // For the full list of query params refer Props section below
    };
    const onTransakEventHandler = (event, data) => {
      switch(event) {
        case Events.ORDER_CREATED:
          console.log(event, data);
          break;
  
        case Events.ORDER_PROCESSING:
          console.log(event, data);
          break;
  
        case Events.ORDER_COMPLETED:
          console.log(event, data);
          break;
  
        default:
          console.log(event, data);
      }
    };
  
    return (
      <TransakWebView
        transakConfig={transakConfig}
        onTransakEvent={onTransakEventHandler}
        // .....
        // For the full list of react-native-webview props refer Props section below
      />
    );
  }

  export default TransakWebViewIntegration