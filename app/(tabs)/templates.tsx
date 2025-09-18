import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useState } from 'react';
import { Calendar, Users, Search, Filter } from 'lucide-react-native';

export default function Templates() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const router = useRouter();


  const templates = [
    {
      id: 1,
      title: 'Independence Day Special',
      category: 'calendar',
      image: 'https://images.pexels.com/photos/6802049/pexels-photo-6802049.jpeg?auto=compress&cs=tinysrgb&w=400',
      premium: false
    },
    {
      id: 2,
      title: 'Victory Rally Banner',
      category: 'political',
      image: 'https://images.pexels.com/photos/8731634/pexels-photo-8731634.jpeg?auto=compress&cs=tinysrgb&w=400',
      premium: false
    },
    {
      id: 3,
      title: 'Festival Greeting',
      category: 'calendar',
      image: 'https://images.pexels.com/photos/15670051/pexels-photo-15670051.jpeg?auto=compress&cs=tinysrgb&w=400',
      premium: false
    },
    {
      id: 4,
      title: 'Election Campaign',
      category: 'political',
      image: 'https://images.pexels.com/photos/5676744/pexels-photo-5676744.jpeg?auto=compress&cs=tinysrgb&w=400',
      premium: true
    },
    {
      id: 5,
      title: 'New Year Wishes',
      category: 'calendar',
      image: 'https://images.pexels.com/photos/1303081/pexels-photo-1303081.jpeg?auto=compress&cs=tinysrgb&w=400',
      premium: false
    },
    {
      id: 6,
      title: 'Community Meet',
      category: 'political',
      image: 'https://images.pexels.com/photos/8369648/pexels-photo-8369648.jpeg?auto=compress&cs=tinysrgb&w=400',
      premium: true
    }
  ];

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(template => template.category === selectedCategory);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Templates</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.searchButton}>
            <Search size={20} color="#6B7280" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Filter size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[styles.categoryButton, selectedCategory === 'all' && styles.activeCategoryButton]}
            onPress={() => setSelectedCategory('all')}
          >
            <Text style={[styles.categoryText, selectedCategory === 'all' && styles.activeCategoryText]}>
              All Templates
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.categoryButton, selectedCategory === 'calendar' && styles.activeCategoryButton]}
            onPress={() => setSelectedCategory('calendar')}
          >
            <Calendar size={16} color={selectedCategory === 'calendar' ? '#FFFFFF' : '#6B7280'} />
            <Text style={[styles.categoryText, selectedCategory === 'calendar' && styles.activeCategoryText]}>
              Calendar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.categoryButton, selectedCategory === 'political' && styles.activeCategoryButton]}
            onPress={() => setSelectedCategory('political')}
          >
            <Users size={16} color={selectedCategory === 'political' ? '#FFFFFF' : '#6B7280'} />
            <Text style={[styles.categoryText, selectedCategory === 'political' && styles.activeCategoryText]}>
              Political
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Templates Grid */}
      <ScrollView style={styles.templatesContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.templatesGrid}>

   {templates.map((template) => (
    <TouchableOpacity
      key={template.id}
      style={styles.templateCard}
      onPress={() =>
        router.push({
          pathname: '/template-details',
          params: {
            id: template.id,
            title: template.title,
            image: template.image,
            category: template.category,
          },
        })
      }
    >
      <View style={styles.templateImageContainer}>
        <Image source={{ uri: template.image }} style={styles.templateImage} />
        {template.premium && (
          <View style={styles.premiumBadge}>
            <Text style={styles.premiumText}>PRO</Text>
          </View>
        )}
      </View>
  
      <View style={styles.templateInfo}>
        <Text style={styles.templateTitle}>{template.title}</Text>
        <Text style={styles.templateCategory}>
          {template.category.charAt(0).toUpperCase() + template.category.slice(1)}
        </Text>
  
        {/* Small Edit button */}
        <TouchableOpacity
          style={styles.editButton}
          onPress={() =>
            router.push({
              pathname: '/edit-banner',
              params: {
                id: template.id,
                title: template.title,
                image: template.image,
                category: template.category,
              },
            })
          }
        >
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  ))}
  
   
  ))}
</View>


      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  searchButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  editButton: {
    marginTop: 8,
    alignSelf: 'flex-end',
    backgroundColor: '#1E40AF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  editButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  
  filterButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  categoriesContainer: {
    paddingVertical: 16,
    paddingLeft: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    gap: 6,
  },
  activeCategoryButton: {
    backgroundColor: '#1E40AF',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeCategoryText: {
    color: '#FFFFFF',
  },
  templatesContainer: {
    flex: 1,
    padding: 20,
  },
  templatesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 100,
  },
  templateCard: {
    width: '48%',
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  templateImageContainer: {
    position: 'relative',
  },
  templateImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  premiumBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#F59E0B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  premiumText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  templateInfo: {
    padding: 12,
  },
  templateTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  templateCategory: {
    fontSize: 12,
    color: '#6B7280',
  },
});