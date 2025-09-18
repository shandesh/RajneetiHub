// app/template-details.tsx
import { View, Text, StyleSheet, Image, TouchableOpacity, Share } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native'; // <-- import back icon

export default function TemplateDetails() {
  const router = useRouter();
  const { id, title, image, category } = useLocalSearchParams();

  // Share button action
  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this template: ${title}`,
        url: image,
      });
    } catch (error) {
      console.log(error);
    }
  };

  // Save button (placeholder)
  const handleSave = () => {
    alert('Template saved successfully!');
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity 
  style={styles.backButton} 
  onPress={() => router.push('/')}> 
  <ArrowLeft size={24} color="#1F2937" />
  <Text style={styles.backText}>Back</Text>
</TouchableOpacity>


      {/* Full Image */}
      <Image source={{ uri: image }} style={styles.image} />

      {/* Info */}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.category}>
        {category?.charAt(0).toUpperCase() + category?.slice(1)}
      </Text>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
          <Text style={styles.buttonText}>Share</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.editButton}
          onPress={() =>
            router.push({
              pathname: '/edit-banner',
              params: { id, title, image, category },
            })
          }
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  backText: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 16,
    textAlign: 'center',
  },
  category: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  saveButton: {
    backgroundColor: '#16A34A',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  shareButton: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  editButton: {
    backgroundColor: '#1E40AF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
