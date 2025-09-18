import { View, Text, StyleSheet, TouchableOpacity, Image, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';

export default function Welcome() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E40AF" />

      <View style={styles.content}>
        {/* App Logo */}
        <Image 
          source={require('../../assets/images/logo.png')} // replace with your logo path
          style={styles.logo}
          resizeMode="contain"
        />

        {/* App Title */}
        <Text style={styles.title}>Political Campaign Pro</Text>
        <Text style={styles.subtitle}>
          Manage your campaigns, banners, and engagement professionally
        </Text>

        {/* Login Button */}
        <TouchableOpacity 
          style={styles.loginButton} 
          onPress={() => router.push('/auth/login')}
        >
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        {/* Create Account Link */}
        <TouchableOpacity 
          style={styles.signupLink} 
          onPress={() => router.push('/auth/signup')}
        >
          <Text style={styles.signupText}>
            Don’t have an account? <Text style={styles.signupHighlight}>Create here</Text>
          </Text>
        </TouchableOpacity>

        {/* Small Info Text */}
        <Text style={styles.footerText}>
          Made in Nepal 🇳🇵
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E40AF', // professional primary color
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  content: {
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#BFDBFE',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 10,
  },
  loginButton: {
    width: 180,
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 16,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E40AF',
  },
  signupLink: {
    marginBottom: 20,
  },
  signupText: {
    fontSize: 12,
    color: '#BFDBFE',
  },
  signupHighlight: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  footerText: {
    fontSize: 12,
    color: '#BFDBFE',
    textAlign: 'center',
    marginTop: 10,
  },
});
