import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image } from 'react-native';
import { useState } from 'react';
import { Camera, CreditCard as Edit3, Facebook, Instagram, Twitter, MessageCircle, Phone } from 'lucide-react-native';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'John Anderson',
    photo: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
    email: 'john.anderson@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Political Ave, Washington DC',
    gender: 'Male',
    politicalParty: 'Democratic Party',
    currentPosition: 'City Council Member',
    electionPosition: 'Mayor - 2024 Elections',
    socialMedia: {
      facebook: 'facebook.com/johnanderson',
      instagram: 'instagram.com/johnanderson',
      twitter: 'twitter.com/johnanderson',
      whatsapp: '+1555123456',
      viber: '+1555123456',
      tiktok: '@johnanderson'
    }
  });

  const handleSave = () => {
    setIsEditing(false);
    // Save profile logic here
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity 
          style={styles.editButton}
          onPress={() => isEditing ? handleSave() : setIsEditing(true)}
        >
          <Edit3 size={16} color="#1E40AF" />
          <Text style={styles.editButtonText}>{isEditing ? 'Save' : 'Edit'}</Text>
        </TouchableOpacity>
      </View>

      {/* Profile Photo */}
      <View style={styles.photoSection}>
        <View style={styles.photoContainer}>
          <Image source={{ uri: profile.photo }} style={styles.profilePhoto} />
          {isEditing && (
            <TouchableOpacity style={styles.cameraButton}>
              <Camera size={16} color="#FFFFFF" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Basic Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Basic Information</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Full Name</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.disabledInput]}
            value={profile.name}
            onChangeText={(text) => setProfile({...profile, name: text})}
            editable={isEditing}
            placeholder="Enter your full name"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Email</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.disabledInput]}
            value={profile.email}
            onChangeText={(text) => setProfile({...profile, email: text})}
            editable={isEditing}
            placeholder="Enter your email"
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Phone Number</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.disabledInput]}
            value={profile.phone}
            onChangeText={(text) => setProfile({...profile, phone: text})}
            editable={isEditing}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Address</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.disabledInput]}
            value={profile.address}
            onChangeText={(text) => setProfile({...profile, address: text})}
            editable={isEditing}
            placeholder="Enter your address"
            multiline
            numberOfLines={2}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Gender</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.disabledInput]}
            value={profile.gender}
            onChangeText={(text) => setProfile({...profile, gender: text})}
            editable={isEditing}
            placeholder="Select gender"
          />
        </View>
      </View>

      {/* Political Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Political Information</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Political Party</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.disabledInput]}
            value={profile.politicalParty}
            onChangeText={(text) => setProfile({...profile, politicalParty: text})}
            editable={isEditing}
            placeholder="Enter your political party"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Current Position</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.disabledInput]}
            value={profile.currentPosition}
            onChangeText={(text) => setProfile({...profile, currentPosition: text})}
            editable={isEditing}
            placeholder="Enter your current position"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Election Position</Text>
          <TextInput
            style={[styles.input, !isEditing && styles.disabledInput]}
            value={profile.electionPosition}
            onChangeText={(text) => setProfile({...profile, electionPosition: text})}
            editable={isEditing}
            placeholder="Enter election position"
          />
        </View>
      </View>

      {/* Social Media */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Social Media Links</Text>
        
        <View style={styles.socialMediaContainer}>
          <View style={styles.socialInputGroup}>
            <View style={styles.socialIcon}>
              <Facebook size={20} color="#1877F2" />
            </View>
            <TextInput
              style={[styles.socialInput, !isEditing && styles.disabledInput]}
              value={profile.socialMedia.facebook}
              onChangeText={(text) => setProfile({
                ...profile, 
                socialMedia: {...profile.socialMedia, facebook: text}
              })}
              editable={isEditing}
              placeholder="Facebook profile URL"
            />
          </View>

          <View style={styles.socialInputGroup}>
            <View style={styles.socialIcon}>
              <Instagram size={20} color="#E4405F" />
            </View>
            <TextInput
              style={[styles.socialInput, !isEditing && styles.disabledInput]}
              value={profile.socialMedia.instagram}
              onChangeText={(text) => setProfile({
                ...profile, 
                socialMedia: {...profile.socialMedia, instagram: text}
              })}
              editable={isEditing}
              placeholder="Instagram profile URL"
            />
          </View>

          <View style={styles.socialInputGroup}>
            <View style={styles.socialIcon}>
              <Twitter size={20} color="#1DA1F2" />
            </View>
            <TextInput
              style={[styles.socialInput, !isEditing && styles.disabledInput]}
              value={profile.socialMedia.twitter}
              onChangeText={(text) => setProfile({
                ...profile, 
                socialMedia: {...profile.socialMedia, twitter: text}
              })}
              editable={isEditing}
              placeholder="Twitter profile URL"
            />
          </View>

          <View style={styles.socialInputGroup}>
            <View style={styles.socialIcon}>
              <MessageCircle size={20} color="#25D366" />
            </View>
            <TextInput
              style={[styles.socialInput, !isEditing && styles.disabledInput]}
              value={profile.socialMedia.whatsapp}
              onChangeText={(text) => setProfile({
                ...profile, 
                socialMedia: {...profile.socialMedia, whatsapp: text}
              })}
              editable={isEditing}
              placeholder="WhatsApp number"
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.socialInputGroup}>
            <View style={styles.socialIcon}>
              <Phone size={20} color="#665CAC" />
            </View>
            <TextInput
              style={[styles.socialInput, !isEditing && styles.disabledInput]}
              value={profile.socialMedia.viber}
              onChangeText={(text) => setProfile({
                ...profile, 
                socialMedia: {...profile.socialMedia, viber: text}
              })}
              editable={isEditing}
              placeholder="Viber number"
              keyboardType="phone-pad"
            />
          </View>
        </View>
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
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
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#EFF6FF',
    gap: 4,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E40AF',
  },
  photoSection: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#FFFFFF',
  },
  photoContainer: {
    position: 'relative',
  },
  profilePhoto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#1E40AF',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#1E40AF',
    borderRadius: 18,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  section: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
  },
  disabledInput: {
    backgroundColor: '#F9FAFB',
    color: '#6B7280',
  },
  socialMediaContainer: {
    gap: 12,
  },
  socialInputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  socialIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
  },
  bottomSpacer: {
    height: 100,
  },
});