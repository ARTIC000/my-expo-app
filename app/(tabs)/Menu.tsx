import { Ionicons } from '@expo/vector-icons';
import React, { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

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
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [coffeeOptions, setCoffeeOptions] = useState({
    milk: false,
    hot: true,
    extraShot: false
  });
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(height)).current;
  const customizationSlideAnim = useRef(new Animated.Value(height)).current;

  // Categorías
  const categories = [
    { id: 'all', name: 'All' },
    { id: 'hot', name: 'Hot Drinks' },
    { id: 'cold', name: 'Cold Drinks' },
    { id: 'espresso', name: 'Espresso' },
    { id: 'tea', name: 'Tea' },
    { id: 'pastry', name: 'Pastry' },
  ];

  // Datos de productos
  const productData = [
    { 
      id: 1, 
      name: 'Caramel Macchiato', 
      price: '£4.00', 
      image: require('@/assets/images/cafe.png'),
      description: 'Sweet caramel with espresso and milk',
      category: 'hot'
    },
    { 
      id: 2, 
      name: 'Coffee Mocha', 
      price: '£3.00', 
      image: require('@/assets/images/cafe.png'),
      description: 'Chocolate and espresso delight',
      category: 'hot'
    },
    { 
      id: 3, 
      name: 'Latte Macchiato', 
      price: '£3.00', 
      image: require('@/assets/images/cafe.png'),
      description: 'Layered espresso and steamed milk',
      category: 'hot'
    },
    { 
      id: 4, 
      name: 'Iced Coffee', 
      price: '£3.50', 
      image: require('@/assets/images/cafe.png'),
      description: 'Chilled coffee with ice',
      category: 'cold'
    },
    { 
      id: 5, 
      name: 'Cappuccino', 
      price: '£3.20', 
      image: require('@/assets/images/cafe.png'),
      description: 'Classic espresso with frothy milk',
      category: 'hot'
    },
    { 
      id: 6, 
      name: 'Green Tea', 
      price: '£2.50', 
      image: require('@/assets/images/cafe.png'),
      description: 'Refreshing green tea',
      category: 'tea'
    },
    { 
      id: 7, 
      name: 'Croissant', 
      price: '£2.00', 
      image: require('@/assets/images/cafe.png'),
      description: 'Buttery French pastry',
      category: 'pastry'
    },
    { 
      id: 8, 
      name: 'Espresso', 
      price: '£2.50', 
      image: require('@/assets/images/cafe.png'),
      description: 'Strong and bold espresso shot',
      category: 'espresso'
    },
  ];

  // Filtrar productos por categoría
  const filteredProducts = selectedCategory === 'All' 
    ? productData 
    : productData.filter(product => product.category === selectedCategory);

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

  const toggleFavorite = (productId) => {
    // Aquí podrías implementar la lógica para marcar como favorito un producto específico
    setIsFavorite(!isFavorite);
  };

  const handleAddToCart = () => {
    closeModal();
  };

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        selectedCategory === item.id && styles.categoryButtonSelected
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Text style={[
        styles.categoryButtonText,
        selectedCategory === item.id && styles.categoryButtonTextSelected
      ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderProductItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.productItem}
      onPress={() => openModal(item)}
    >
      <View style={styles.productImageContainer}>
        <Image source={item.image} style={styles.productItemImage} />
        <TouchableOpacity 
          style={styles.heartButton}
          onPress={(e) => {
            e.stopPropagation(); // Evita que se abra el modal
            toggleFavorite(item.id);
          }}
        >
          <Ionicons 
            name={isFavorite ? "heart" : "heart-outline"} 
            size={20} 
            color="white" 
          />
        </TouchableOpacity>
      </View>
      <View style={styles.productItemInfo}>
        <Text style={styles.productItemName}>{item.name}</Text>
        <Text style={styles.productItemDescription} numberOfLines={2}>{item.description}</Text>
        <View style={styles.productItemFooter}>
          <Text style={styles.productItemPrice}>{item.price}</Text>
          <TouchableOpacity 
            style={styles.productItemAddButton}
            onPress={() => openModal(item)}
          >
            <Ionicons name="add" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>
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
                <Text style={styles.greeting}>Menu</Text>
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

        {/* Categorías */}
        <View style={styles.categoriesContainer}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesList}
            contentContainerStyle={styles.categoriesContent}
          />
        </View>

        {/* Grid de Productos */}
        <View style={styles.productsSection}>
          <FlatList
            data={filteredProducts}
            renderItem={renderProductItem}
            keyExtractor={item => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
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
                  <View style={styles.productImageContainerr}>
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
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  headerBackground: {
    width: '100%',
    height: 250,
    justifyContent: 'flex-end',
  },
  headerOverlay: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 28,
    color: 'white',
    fontWeight: 'bold',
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
  categoriesContainer: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  categoriesList: {
    marginBottom: 10,
  },
  categoriesContent: {
    gap: 10,
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#eee',
    borderRadius: 20,
  },
  categoryButtonSelected: {
    backgroundColor: '#ff7f00',
  },
  categoryButtonText: {
    fontSize: 14,
    color: '#333',
  },
  categoryButtonTextSelected: {
    color: 'white',
    fontWeight: 'bold',
  },
  productsSection: {
    paddingHorizontal: 16,
    marginTop: 10,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  productItem: {
    width: '48%',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    marginBottom: 16,
    overflow: 'hidden',
  },
  productImageContainer: {
    position: 'relative',
  },
  productItemImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  heartButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#00000080',
    padding: 6,
    borderRadius: 15,
  },
  productItemInfo: {
    padding: 10,
  },
  productItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productItemDescription: {
    fontSize: 12,
    color: '#777',
  },
  productItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  productItemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  productItemAddButton: {
    backgroundColor: '#ff7f00',
    padding: 6,
    borderRadius: 15,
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
  productImageContainerr: {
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
