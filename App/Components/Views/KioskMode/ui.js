import React, { useEffect, useState } from 'react';
import { View, StyleSheet, StatusBar, BackHandler, Alert } from 'react-native';
import { WebView } from 'react-native-webview';
import { Text } from '@Atoms';
import { Screen } from '@Templates';

const KioskMode = props => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const bookerUrl =
    'https://v3-booker.iclerk.io/scan2book/booker/6424e36956764c13b597d04dd2a537cd/53585abd40e1c5ce';

  // WebView event handlers
  const handleWebViewLoadStart = () => {
    setIsLoading(true);
    setError(null);
  };

  const handleWebViewLoadEnd = () => {
    setIsLoading(false);
  };

  const handleWebViewError = syntheticEvent => {
    const { nativeEvent } = syntheticEvent;
    console.error('WebView error: ', nativeEvent);
    setError('Failed to load booker. Retrying...');
    setIsLoading(false);
    // Retry after 5 seconds
    setTimeout(() => {
      setError(null);
    }, 5000);
  };

  // Handle back button to prevent exiting KIOSK mode
  useEffect(() => {
    const backAction = () => {
      Alert.alert(
        'Exit KIOSK Mode',
        'Are you sure you want to exit KIOSK mode?',
        [
          {
            text: 'Cancel',
            onPress: () => null,
            style: 'cancel'
          },
          {
            text: 'Exit',
            onPress: () => {
              // You can add navigation logic here to go back to main app
              console.log('Exiting KIOSK mode');
            }
          }
        ]
      );
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, []);

  // Auto-open booker when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Set status bar for KIOSK mode
  useEffect(() => {
    StatusBar.setHidden(true, 'fade');
    return () => {
      StatusBar.setHidden(false, 'fade');
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      <WebView
        source={{ uri: bookerUrl }}
        style={styles.webView}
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
        <View style={styles.loadingOverlay}>
          <Text style={styles.loadingText}>Loading KIOSK Mode...</Text>
        </View>
      )}
      {error && (
        <View style={styles.errorOverlay}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000'
  },
  webView: {
    flex: 1
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 18
  },
  errorOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  },
  errorText: {
    color: '#ff4444',
    fontSize: 16,
    textAlign: 'center',
    marginHorizontal: 20
  }
});

export default KioskMode;
