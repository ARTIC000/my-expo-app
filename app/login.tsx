import { useRouter } from 'expo-router';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions,
  StatusBar,
  ImageBackground,
  TextInput
} from 'react-native';
import { useState } from 'react';

const { width, height } = Dimensions.get('window');

export default function AuthScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  const handleAuth = () => {
    // Navegar a la pantalla principal sin verificación
    router.replace('/(tabs)');
  };

  const handleSocialLogin = (provider: string) => {
    // Simular login con redes sociales
    console.log(`Login con ${provider}`);
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Encabezado con solo la parte superior de la imagen */}
      <View style={styles.headerContainer}>
        <ImageBackground 
          source={require('@/assets/images/si.jpeg')}
          style={styles.headerImage}
          resizeMode="cover"
        >
        <Text style={styles.title}>
          {activeTab === 'login' ? "Let's get you signed in" : "Let's get you registered!"}
        </Text>
        </ImageBackground>
      </View>
      
      <View style={styles.content}>
        {/* Selector de pestañas */}
        <View style={styles.tabSelector}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'login' && styles.activeTab]}
            onPress={() => setActiveTab('login')}
          >
            <Text style={[styles.tabText, activeTab === 'login' && styles.activeTabText]}>
              Sign In
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'register' && styles.activeTab]}
            onPress={() => setActiveTab('register')}
          >
            <Text style={[styles.tabText, activeTab === 'register' && styles.activeTabText]}>
              Register
            </Text>
          </TouchableOpacity>
        </View>
        
        {/* Resto del código permanece igual */}
        {/* Formulario de Login */}
        {activeTab === 'login' && (
          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>Login</Text>
            
            <View style={styles.form}>
              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor="#999"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#999"
                secureTextEntry
              />
              
              <TouchableOpacity style={styles.authButton} onPress={handleAuth}>
                <Text style={styles.authButtonText}>Login</Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.socialText}>login with</Text>
            
            {/* Botones de redes sociales */}
            <View style={styles.socialButtons}>
              <TouchableOpacity 
                style={[styles.socialButton, styles.googleButton]}
                onPress={() => handleSocialLogin('Google')}
              >
                <Text style={styles.socialButtonText}>G+</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.socialButton, styles.facebookButton]}
                onPress={() => handleSocialLogin('Facebook')}
              >
                <Text style={styles.socialButtonText}>f</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.socialButton, styles.appleButton]}
                onPress={() => handleSocialLogin('Apple')}
              >
                <Text style={styles.socialButtonText}></Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.switchAuth}>
              <Text style={styles.switchText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => setActiveTab('register')}>
                <Text style={styles.switchLink}>Register Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        
        {/* Formulario de Register */}
        {activeTab === 'register' && (
          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>Register</Text>
            
            <View style={styles.form}>
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                placeholderTextColor="#999"
                autoCapitalize="words"
              />
              
              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor="#999"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#999"
                secureTextEntry
              />
              
              <TouchableOpacity style={styles.authButton} onPress={handleAuth}>
                <Text style={styles.authButtonText}>Register</Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.socialText}>register with</Text>
            
            {/* Botones de redes sociales */}
            <View style={styles.socialButtons}>
              <TouchableOpacity 
                style={[styles.socialButton, styles.googleButton]}
                onPress={() => handleSocialLogin('Google')}
              >
                <Text style={styles.socialButtonText}>G+</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.socialButton, styles.facebookButton]}
                onPress={() => handleSocialLogin('Facebook')}
              >
                <Text style={styles.socialButtonText}>f</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.socialButton, styles.appleButton]}
                onPress={() => handleSocialLogin('Apple')}
              >
                <Text style={styles.socialButtonText}></Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.switchAuth}>
              <Text style={styles.switchText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => setActiveTab('login')}>
                <Text style={styles.switchLink}>Login Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer: {
    height: height * 0.2, // Reducimos la altura para mostrar solo la parte superior
    overflow: 'hidden',
  },
  headerImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-start', // Alinea el contenido en la parte superior
    alignItems: 'center',
  },
  headerOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 10,
    borderRadius: 10,
    marginTop: 20, // Espacio desde la parte superior
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
    color: '#FFFFFF',
    marginTop: 80,
  },
  tabSelector: {
    flexDirection: 'row',
    width: '80%',
    height: 50,
    backgroundColor: '#F0F0F0',
    borderRadius: 25,
    marginBottom: 25,
    overflow: 'hidden',
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#fc8e40ff',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1E1E1E',
    alignSelf: 'flex-start',
  },
  form: {
    width: '100%',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  authButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  authButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  socialText: {
    marginBottom: 15,
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 25,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  googleButton: {
    backgroundColor: '#DB4437',
  },
  facebookButton: {
    backgroundColor: '#4267B2',
  },
  appleButton: {
    backgroundColor: '#000000',
  },
  socialButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  switchAuth: {
    flexDirection: 'row',
  },
  switchText: {
    color: '#666',
  },
  switchLink: {
    color: '#4A90E2',
    fontWeight: '600',
  },
});