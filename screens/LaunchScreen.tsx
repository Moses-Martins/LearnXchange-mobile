import { Image, StyleSheet, View } from 'react-native';
import Logo from '../assets/logo.png';

export default function LaunchScreen() {
  return (
    <View style={styles.container}>
        <Image source={Logo} style={styles.logo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
  }
});
