import React, { useEffect, useState } from 'react';
import useService from './service';
import useStyles from './styles';
import {
  Image,
  View,
  TouchableOpacity,
  Linking,
  Alert,
  StatusBar
} from 'react-native';
import { Text } from '@Atoms';
import { Screen } from '@Templates';
import { WebView } from 'react-native-webview';

const Welcome = props => {
  const { onContinue } = useService(props);
  const { container, image, button } = useStyles();
  const [showWebView, setShowWebView] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const bookerUrl =
    'https://v3-booker.iclerk.io/scan2book/booker/6424e36956764c13b597d04dd2a537cd/53585abd40e1c5ce';

  // Function to open the booker
  const openBooker = () => {
    setShowWebView(true);
    setIsLoading(true);
  };

  // Automatically open booker when component mounts
  useEffect(() => {
    // Add a small delay to ensure the screen is fully loaded
    const timer = setTimeout(() => {
      openBooker();
    }, 1000); // 1 second delay

    // Cleanup timer if component unmounts
    return () => clearTimeout(timer);
  }, []);

  // Hide status bar for KIOSK mode
  useEffect(() => {
    StatusBar.setHidden(true, 'fade');
    return () => {
      StatusBar.setHidden(false, 'fade');
    };
  }, []);

  // WebView event handlers
  const handleWebViewLoadStart = () => {
    setIsLoading(true);
  };

  const handleWebViewLoadEnd = () => {
    setIsLoading(false);
  };

  const handleWebViewError = syntheticEvent => {
    const { nativeEvent } = syntheticEvent;
    console.error('WebView error: ', nativeEvent);
    setIsLoading(false);
    Alert.alert('Error', 'Failed to load the booker page');
  };

  if (showWebView) {
    return (
      <View style={{ flex: 1, backgroundColor: '#000000' }}>
        <StatusBar hidden={true} />
        <WebView
          source={{ uri: bookerUrl }}
          style={{ flex: 1 }}
          onLoadStart={handleWebViewLoadStart}
          onLoadEnd={handleWebViewLoadEnd}
          onError={handleWebViewError}
          // KIOSK Mode Configuration
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          scalesPageToFit={true}
          allowsInlineMediaPlayback={true}
          mediaPlaybackRequiresUserAction={false}
          // Hide navigation controls
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          // Security settings
          mixedContentMode="compatibility"
          thirdPartyCookiesEnabled={true}
          sharedCookiesEnabled={true}
          // User agent for better compatibility
          userAgent="Mozilla/5.0 (Linux; Android 10; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36"
          // Injected JavaScript to hide any remaining UI elements
          injectedJavaScript={`
            // Hide any potential URL bars or navigation elements
            const style = document.createElement('style');
            style.innerHTML = \`
              body { 
                margin: 0; 
                padding: 0; 
                overflow-x: hidden;
                -webkit-user-select: none;
                -webkit-touch-callout: none;
              }
              * {
                -webkit-tap-highlight-color: transparent;
              }
              /* Hide any browser UI elements */
              .browser-ui, .url-bar, .navigation-bar, .toolbar {
                display: none !important;
              }
            \`;
            document.head.appendChild(style);
            true;
          `}
          onMessage={event => {
            console.log('WebView message:', event.nativeEvent.data);
          }}
        />
        {isLoading && (
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#000000',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 1000
            }}>
            <Text style={{ color: '#ffffff', fontSize: 18 }}>
              Loading Booker...
            </Text>
          </View>
        )}
      </View>
    );
  }

  return (
    <>
      <Screen>
        <View style={container}>
          <Text h3 center style={{ marginBottom: 20 }}>
            Opening Booker...
          </Text>

          <TouchableOpacity onPress={openBooker} style={button}>
            <Text h5 center>
              Open Booker
            </Text>
          </TouchableOpacity>
        </View>
      </Screen>
    </>
  );
};

export default Welcome;
