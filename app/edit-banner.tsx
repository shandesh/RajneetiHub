import { View, Text, Image, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function EditBanner() {
  const { id, title, image, category } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Editing: {title}</Text>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.category}>Category: {category}</Text>
      {/* 📝 Add your editing UI here (text input, image picker, etc.) */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F8FAFC' },
  heading: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  image: { width: '100%', height: 200, borderRadius: 12, marginBottom: 20 },
  category: { fontSize: 14, color: '#6B7280' },
});
