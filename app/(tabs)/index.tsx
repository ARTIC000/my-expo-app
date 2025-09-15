import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Modal,
  Animated,
  Image,
  ImageBackground,
  FlatList,
  TextInput
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function TabIndexScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [customizationModalVisible, setCustomizationModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('medium');
  const [selectedMilk, setSelectedMilk] = useState('regular');
  const [withCream, setWithCream] = useState(false);
  const [withCaffeine, setWithCaffeine] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [coffeeOptions, setCoffeeOptions] = useState({
    milk: false,
    hot: true,
    extraShot: false
  });
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(height)).current;
  const customizationSlideAnim = useRef(new Animated.Value(height)).current;

  // Datos de productos para el carrusel
  const carouselItems = [
    { 
      id: 1, 
      name: 'Caramel Macchiato', 
      price: '£4.00', 
      image: require('@/assets/images/cafe.png'),
      description: 'Sweet caramel with espresso and milk'
    },
    { 
      id: 2, 
      name: 'Coffee Mocha', 
      price: '£3.00', 
      image: require('@/assets/images/cafe.png'),
      description: 'Chocolate and espresso delight'
    },
    { 
      id: 3, 
      name: 'Latte Macchiato', 
      price: '£3.00', 
      image: require('@/assets/images/cafe.png'),
      description: 'Layered espresso and steamed milk'
    },
  ];

  // Datos para la lista de productos
  const productList = [
    { 
      id: 1, 
      name: 'Caramel Macchiato', 
      price: '£4.00', 
      image: require('@/assets/images/cafe.png'),
      description: 'Sweet caramel with espresso and milk' 
    },
    { 
      id: 2, 
      name: 'Coffee Mocha', 
      price: '£3.00', 
      image: require('@/assets/images/cafe.png'),
      description: 'Chocolate and espresso delight' 
    },
    { 
      id: 3, 
      name: 'Latte Macchiato', 
      price: '£3.00', 
      image: require('@/assets/images/cafe.png'),
      description: 'Layered espresso and steamed milk' 
    },
    { 
      id: 4, 
      name: 'Cappuccino', 
      price: '£3.50', 
      image: require('@/assets/images/cafe.png'),
      description: 'Classic espresso with frothy milk' 
    },
  ];

  // Opciones de leche
  const milkOptions = [
    { id: 'regular', name: 'Regular Milk' },
    { id: 'skim', name: 'Skim Milk' },
    { id: 'oat', name: 'Oat Milk' },
    { id: 'almond', name: 'Almond Milk' },
    { id: 'soy', name: 'Soy Milk' },
    { id: 'none', name: 'No Milk' },
  ];

  const openModal = (product) => {
    setSelectedProduct(product);
    setModalVisible(true);
    // Animación de entrada
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      })
    ]).start();
  };

  const closeModal = () => {
    // Animación de salida
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 400,
        useNativeDriver: true,
      })
    ]).start(() => {
      setModalVisible(false);
      setSelectedProduct(null);
    });
  };

  const openCustomizationModal = () => {
    setModalVisible(false);
    setCustomizationModalVisible(true);
    Animated.timing(customizationSlideAnim, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const closeCustomizationModal = () => {
    Animated.timing(customizationSlideAnim, {
      toValue: height,
      duration: 400,
      useNativeDriver: true,
    }).start(() => {
      setModalVisible(true);
      setCustomizationModalVisible(false);
    });
  };

  const saveCustomization = () => {
    closeCustomizationModal();
  };

  const toggleOption = (option) => {
    setCoffeeOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const handleAddToCart = () => {
    closeModal();
  };

  const renderCarouselItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.carouselItem}
      onPress={() => openModal(item)}
    >
      <Image source={item.image} style={styles.carouselImage} resizeMode="cover" />
      <View style={styles.carouselContent}>
        <Text style={styles.carouselProductName}>{item.name}</Text>
        <View style={styles.carouselFooter}>
          <Text style={styles.carouselPrice}>{item.price}</Text>
          <TouchableOpacity 
            style={styles.carouselAddButton}
            onPress={() => openModal(item)}
          >
            <Ionicons name="add" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderProductItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.productItem}
      onPress={() => openModal(item)}
    >
      <Image source={item.image} style={styles.productItemImage} />
      <View style={styles.productItemInfo}>
        <Text style={styles.productItemName}>{item.name}</Text>
        <Text style={styles.productItemDescription}>{item.description}</Text>
      </View>
      <TouchableOpacity 
        style={styles.productItemAddButton}
        onPress={() => openModal(item)}
      >
        <Ionicons name="add" size={24} color="white" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderMilkOption = ({ item }) => (
    <TouchableOpacity
      style={styles.optionItem}
      onPress={() => setSelectedMilk(item.id)}
    >
      <View style={styles.radioContainer}>
        <View style={[
          styles.radioCircle,
          selectedMilk === item.id && styles.radioCircleSelected
        ]}>
          {selectedMilk === item.id && <View style={styles.radioInnerCircle} />}
        </View>
      </View>
      <Text style={styles.optionText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header con imagen de fondo */}
        <ImageBackground 
          source={require('@/assets/images/si.jpeg')}
          style={styles.headerBackground}
          resizeMode="cover"
        >
          <View style={styles.headerOverlay}>
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>Good morning, user</Text>
                <Text style={styles.subtitle}>Gocidh Cap</Text>
                <Text style={styles.legulate}>Legulate 22. Weecleo</Text>
              </View>
            </View>

            {/* Search Bar con lupa naranja */}
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search"
                placeholderTextColor="#999"
              />
              <TouchableOpacity style={styles.searchButton}>
                <Ionicons name="search" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>

        {/* Carrusel */}
        <View style={styles.carouselContainer}>
          <Text style={styles.sectionTitle}>Special Offers</Text>
          <FlatList
            data={carouselItems}
            renderItem={renderCarouselItem}
            keyExtractor={item => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            style={styles.carousel}
          />
        </View>

        {/* Products List */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>New in</Text>
          <FlatList
            data={productList}
            renderItem={renderProductItem}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>

      {/* Modal de Producto */}
      <Modal
        animationType="none"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <Animated.View 
            style={[
              styles.modalContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }]
              }
            ]}
          >
            {selectedProduct && (
              <View style={styles.modalContent}>
                {/* Imagen de fondo del logo */}
                <Image 
                  source={require('@/assets/images/Logo.jpeg')} 
                  style={styles.modalBackgroundImage}
                  blurRadius={5}
                />
                
                {/* Contenido del modal */}
                <View style={styles.modalForeground}>
                  {/* Botón de corazón en la esquina superior derecha */}
                  <TouchableOpacity 
                    style={styles.favoriteButton}
                    onPress={toggleFavorite}
                  >
                    <Ionicons 
                      name={isFavorite ? "heart" : "heart-outline"} 
                      size={28} 
                      color={isFavorite ? "#ff7f00" : "#333"} 
                    />
                  </TouchableOpacity>
                  
                  {/* Contenedor para la imagen del producto con fondo */}
                  <View style={styles.productImageContainer}>
                    <ImageBackground 
                      source={require('@/assets/images/si.jpeg')}
                      style={styles.productImageBackground}
                      resizeMode="cover"
                    >
                      <Image source={selectedProduct.image} style={styles.modalProductImage} />
                    </ImageBackground>
                  </View>
                  
                  {/* Nombre y precio */}
                  <Text style={styles.modalProductName}>{selectedProduct.name}</Text>
                  <Text style={styles.modalProductDescription}>Rich espresso with creamy milk and caramel sauce</Text>
                  
                  {/* Selector de tamaño */}
                  <View style={styles.sizeSelector}>
                    <Text style={styles.sectionLabel}>Size</Text>
                    <View style={styles.sizeButtons}>
                      {['small', 'medium', 'large'].map(size => (
                        <TouchableOpacity
                          key={size}
                          style={[
                            styles.sizeButton,
                            selectedSize === size && styles.sizeButtonSelected
                          ]}
                          onPress={() => setSelectedSize(size)}
                        >
                          <Text style={[
                            styles.sizeButtonText,
                            selectedSize === size && styles.sizeButtonTextSelected
                          ]}>
                            {size.charAt(0).toUpperCase() + size.slice(1)}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                  
                  {/* Personalización */}
                  <View style={styles.customizationSection}>
                    <Text style={styles.sectionLabel}>Customize your coffee</Text>
                    <View style={styles.optionButtons}>
                      <TouchableOpacity
                        style={[
                          styles.optionButton,
                          coffeeOptions.milk && styles.optionButtonSelected
                        ]}
                        onPress={() => toggleOption('milk')}
                      >
                        <Text style={styles.optionButtonText}>With Milk</Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity
                        style={[
                          styles.optionButton,
                          coffeeOptions.hot && styles.optionButtonSelected
                        ]}
                        onPress={() => toggleOption('hot')}
                      >
                        <Text style={styles.optionButtonText}>Hot</Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity
                        style={[
                          styles.optionButton,
                          coffeeOptions.extraShot && styles.optionButtonSelected
                        ]}
                        onPress={() => toggleOption('extraShot')}
                      >
                        <Text style={styles.optionButtonText}>Extra Shot</Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity 
                        style={styles.changeButton} 
                        onPress={openCustomizationModal}
                      >
                        <Text style={styles.changeButtonText}>Change</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  
                  {/* Footer con precio y botón */}
                  <View style={styles.modalFooter}>
                    <Text style={styles.modalPrice}>{selectedProduct.price}</Text>
                    <TouchableOpacity 
                      style={styles.addToCartButton}
                      onPress={handleAddToCart}
                    >
                      <Text style={styles.addToCartText}>Add to Cart</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          </Animated.View>
        </View>
      </Modal>

      {/* Modal de Personalización */}
      <Modal
        animationType="none"
        transparent={true}
        visible={customizationModalVisible}
        onRequestClose={closeCustomizationModal}
      >
        <View style={styles.customizationModalOverlay}>
          <Animated.View 
            style={[
              styles.customizationModalContainer,
              {
                transform: [{ translateY: customizationSlideAnim }]
              }
            ]}
          >
            <View style={styles.customizationModalContent}>
              <Text style={styles.customizationModalTitle}>Customize Your Drink</Text>
              
              {/* Opciones de leche */}
              <View style={styles.customizationSection}>
                <Text style={styles.customizationSectionTitle}>Milk Type</Text>
                <FlatList
                  data={milkOptions}
                  renderItem={renderMilkOption}
                  keyExtractor={item => item.id}
                  scrollEnabled={false}
                />
              </View>

              {/* Opciones de crema */}
              <View style={styles.customizationSection}>
                <Text style={styles.customizationSectionTitle}>Cream</Text>
                <TouchableOpacity
                  style={styles.toggleOption}
                  onPress={() => setWithCream(!withCream)}
                >
                  <View style={styles.toggleContainer}>
                    <View style={[
                      styles.toggleCircle,
                      withCream && styles.toggleCircleSelected
                    ]}>
                      {withCream && <View style={styles.toggleInnerCircle} />}
                    </View>
                    <Text style={styles.toggleText}>With Cream</Text>
                  </View>
                </TouchableOpacity>
              </View>

              {/* Opciones de cafeína */}
              <View style={styles.customizationSection}>
                <Text style={styles.customizationSectionTitle}>Caffeine</Text>
                <TouchableOpacity
                  style={styles.toggleOption}
                  onPress={() => setWithCaffeine(!withCaffeine)}
                >
                  <View style={styles.toggleContainer}>
                    <View style={[
                      styles.toggleCircle,
                      withCaffeine && styles.toggleCircleSelected
                    ]}>
                      {withCaffeine && <View style={styles.toggleInnerCircle} />}
                    </View>
                    <Text style={styles.toggleText}>With Caffeine</Text>
                  </View>
                </TouchableOpacity>
              </View>

              {/* Botón de guardar */}
              <TouchableOpacity style={styles.saveButton} onPress={saveCustomization}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  headerBackground: {
    width: '100%',
    height: 220,
  },
  headerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 20,
    justifyContent: 'space-between',
  },
  header: {
    marginTop: 40,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 2,
  },
  legulate: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingHorizontal: 15,
    height: 45,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#ff7f00',
    padding: 8,
    borderRadius: 30,
    marginLeft: 8,
  },
  carouselContainer: {
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 16,
  },
  carousel: {
    height: 220,
  },
  carouselItem: {
    width: width - 64,
    height: 220,
    marginRight: 16,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  carouselImage: {
    width: '100%',
    height: 140,
  },
  carouselContent: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
  },
  carouselProductName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E1E1E',
  },
  carouselFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  carouselPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  carouselAddButton: {
    backgroundColor: '#ff7f00',
    padding: 6,
    borderRadius: 20,
  },
  productsSection: {
    padding: 16,
  },
  productItem: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 16,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productItemImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 12,
  },
  productItemInfo: {
    flex: 1,
  },
  productItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E1E1E',
    marginBottom: 4,
  },
  productItemDescription: {
    fontSize: 14,
    color: '#666',
  },
  productItemAddButton: {
    backgroundColor: '#ff7f00',
    padding: 8,
    borderRadius: 20,
  },
  // Estilos del modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    height: '90%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  modalContent: {
    flex: 1,
    position: 'relative',
  },
  modalBackgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.1,
  },
  modalForeground: {
    flex: 1,
    padding: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  favoriteButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    padding: 8,
  },
  productImageContainer: {
    alignSelf: 'center',
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    width: 200,
    height: 200,
  },
  productImageBackground: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalProductImage: {
    width: 120,
    height: 120,
  },
  modalProductName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E1E1E',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalProductDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  sizeSelector: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E1E1E',
    marginBottom: 12,
  },
  sizeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sizeButton: {
    flex: 1,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  sizeButtonSelected: {
    backgroundColor: '#6366f1',
  },
  sizeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  sizeButtonTextSelected: {
    color: 'white',
  },
  customizationSection: {
    marginBottom: 24,
  },
  optionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  optionButtonSelected: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  optionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  changeButton: {
    padding: 12,
    backgroundColor: '#ff7f00',
    borderRadius: 12,
  },
  changeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  modalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
  addToCartButton: {
    backgroundColor: '#6366f1',
    padding: 16,
    borderRadius: 12,
    minWidth: 120,
    alignItems: 'center',
  },
  addToCartText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },

  // Estilos para el modal de personalización
  customizationModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  customizationModalContainer: {
    height: '90%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  customizationModalContent: {
    flex: 1,
    backgroundColor: 'white',
    padding: 24,
  },
  customizationModalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 24,
    textAlign: 'center',
  },
  customizationSectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E1E1E',
    marginBottom: 16,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  radioContainer: {
    marginRight: 16,
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleSelected: {
    borderColor: '#ff7f00',
  },
  radioInnerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ff7f00',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  toggleOption: {
    paddingVertical: 12,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  toggleCircleSelected: {
    borderColor: '#ff7f00',
  },
  toggleInnerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ff7f00',
  },
  toggleText: {
    fontSize: 16,
    color: '#333',
  },
  saveButton: {
    backgroundColor: '#ff7f00',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});