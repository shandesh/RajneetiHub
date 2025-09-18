import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image, ScrollView } from 'react-native';
import { useState } from 'react';
import { X, Save, Share2, Type, Image as ImageIcon, Palette, Move3d as Move3D, Download, Layers } from 'lucide-react-native';

interface TemplateEditorProps {
  template: {
    id: number;
    title: string;
    image: string;
    category: string;
  };
  onClose: () => void;
}

export default function TemplateEditor({ template, onClose }: TemplateEditorProps) {
  const [editMode, setEditMode] = useState('layers');
  const [templateData, setTemplateData] = useState({
    title: 'Your Campaign Title Here',
    subtitle: 'Building a Better Future Together',
    name: 'John Anderson',
    position: 'City Council Member',
    party: 'Democratic Party',
    address: 'Washington DC',
    backgroundColor: '#1E40AF',
    textColor: '#FFFFFF',
    leaderPhoto: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
    partyLogo: 'https://images.pexels.com/photos/8369648/pexels-photo-8369648.jpeg?auto=compress&cs=tinysrgb&w=100',
    // Layer positions and sizes for Photoshop-like editing
    layers: {
      title: { x: 50, y: 30, width: 300, height: 60, fontSize: 24 },
      subtitle: { x: 50, y: 100, width: 300, height: 40, fontSize: 16 },
      leaderPhoto: { x: 20, y: 200, width: 60, height: 60 },
      partyLogo: { x: 280, y: 200, width: 50, height: 50 },
      name: { x: 90, y: 210, width: 180, height: 20, fontSize: 16 },
      position: { x: 90, y: 230, width: 180, height: 20, fontSize: 12 }
    }
  });

  const colorOptions = [
    '#1E40AF', '#DC2626', '#059669', '#7C2D12', 
    '#4338CA', '#BE123C', '#0F766E', '#A16207'
  ];

  const handleSave = () => {
    console.log('Saving template:', templateData);
    onClose();
  };

  const handleShare = (platform: string) => {
    console.log(`Sharing to ${platform}:`, templateData);
  };

  const renderLayersEditor = () => (
    <View style={styles.editorSection}>
      <Text style={styles.editorTitle}>Template Layers</Text>
      <Text style={styles.editorDescription}>
        Tap and drag elements in the preview to reposition them
      </Text>
      
      <View style={styles.layersList}>
        <View style={styles.layerItem}>
          <View style={styles.layerIcon}>
            <Type size={16} color="#1E40AF" />
          </View>
          <Text style={styles.layerName}>Main Title</Text>
          <TouchableOpacity style={styles.layerToggle}>
            <Text style={styles.layerToggleText}>Visible</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.layerItem}>
          <View style={styles.layerIcon}>
            <Type size={16} color="#1E40AF" />
          </View>
          <Text style={styles.layerName}>Subtitle</Text>
          <TouchableOpacity style={styles.layerToggle}>
            <Text style={styles.layerToggleText}>Visible</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.layerItem}>
          <View style={styles.layerIcon}>
            <ImageIcon size={16} color="#DC2626" />
          </View>
          <Text style={styles.layerName}>Leader Photo</Text>
          <TouchableOpacity style={styles.layerToggle}>
            <Text style={styles.layerToggleText}>Visible</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.layerItem}>
          <View style={styles.layerIcon}>
            <ImageIcon size={16} color="#F59E0B" />
          </View>
          <Text style={styles.layerName}>Party Logo</Text>
          <TouchableOpacity style={styles.layerToggle}>
            <Text style={styles.layerToggleText}>Visible</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.layerItem}>
          <View style={styles.layerIcon}>
            <Palette size={16} color="#10B981" />
          </View>
          <Text style={styles.layerName}>Background</Text>
          <TouchableOpacity style={styles.layerToggle}>
            <Text style={styles.layerToggleText}>Visible</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.layerControls}>
        <TouchableOpacity style={styles.controlButton}>
          <Text style={styles.controlButtonText}>Reset Positions</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton}>
          <Text style={styles.controlButtonText}>Auto Align</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTextEditor = () => (
    <View style={styles.editorSection}>
      <Text style={styles.editorTitle}>Text Editor</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Main Title</Text>
        <TextInput
          style={styles.textInput}
          value={templateData.title}
          onChangeText={(text) => setTemplateData({...templateData, title: text})}
          placeholder="Enter main title"
          multiline
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Subtitle</Text>
        <TextInput
          style={styles.textInput}
          value={templateData.subtitle}
          onChangeText={(text) => setTemplateData({...templateData, subtitle: text})}
          placeholder="Enter subtitle"
          multiline
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Your Name</Text>
        <TextInput
          style={styles.textInput}
          value={templateData.name}
          onChangeText={(text) => setTemplateData({...templateData, name: text})}
          placeholder="Enter your name"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Position</Text>
        <TextInput
          style={styles.textInput}
          value={templateData.position}
          onChangeText={(text) => setTemplateData({...templateData, position: text})}
          placeholder="Enter your position"
        />
      </View>
    </View>
  );

  const renderColorEditor = () => (
    <View style={styles.editorSection}>
      <Text style={styles.editorTitle}>Colors</Text>
      
      <Text style={styles.colorLabel}>Background Color</Text>
      <View style={styles.colorGrid}>
        {colorOptions.map((color) => (
          <TouchableOpacity
            key={color}
            style={[
              styles.colorOption,
              { backgroundColor: color },
              templateData.backgroundColor === color && styles.selectedColor
            ]}
            onPress={() => setTemplateData({...templateData, backgroundColor: color})}
          />
        ))}
      </View>
    </View>
  );

  const renderImageEditor = () => (
    <View style={styles.editorSection}>
      <Text style={styles.editorTitle}>Images</Text>
      
      <TouchableOpacity style={styles.imageUpload}>
        <ImageIcon size={24} color="#6B7280" />
        <Text style={styles.uploadText}>Change Leader Photo</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.imageUpload}>
        <ImageIcon size={24} color="#6B7280" />
        <Text style={styles.uploadText}>Change Party Logo</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <X size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Template</Text>
        </View>
        
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
            <Save size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Preview */}
      <View style={styles.previewContainer}>
        <View style={[styles.templatePreview, { backgroundColor: templateData.backgroundColor }]}>
          <Text style={[styles.previewTitle, { color: templateData.textColor }]}>
            {templateData.title}
          </Text>
          <Text style={[styles.previewSubtitle, { color: templateData.textColor }]}>
            {templateData.subtitle}
          </Text>
          
          <View style={styles.previewFooter}>
            <Image source={{ uri: templateData.leaderPhoto }} style={styles.previewPhoto} />
            <View style={styles.previewInfo}>
              <Text style={[styles.previewName, { color: templateData.textColor }]}>
                {templateData.name}
              </Text>
              <Text style={[styles.previewPosition, { color: templateData.textColor }]}>
                {templateData.position}
              </Text>
            </View>
            <Image source={{ uri: templateData.partyLogo }} style={styles.previewLogo} />
          </View>
        </View>
      </View>

      {/* Editor Tabs */}
      <View style={styles.editorTabs}>
        <TouchableOpacity
          style={[styles.tab, editMode === 'layers' && styles.activeTab]}
          onPress={() => setEditMode('layers')}
        >
          <Layers size={20} color={editMode === 'layers' ? '#1E40AF' : '#6B7280'} />
          <Text style={[styles.tabText, editMode === 'layers' && styles.activeTabText]}>Layers</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, editMode === 'text' && styles.activeTab]}
          onPress={() => setEditMode('text')}
        >
          <Type size={20} color={editMode === 'text' ? '#1E40AF' : '#6B7280'} />
          <Text style={[styles.tabText, editMode === 'text' && styles.activeTabText]}>Text</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, editMode === 'color' && styles.activeTab]}
          onPress={() => setEditMode('color')}
        >
          <Palette size={20} color={editMode === 'color' ? '#1E40AF' : '#6B7280'} />
          <Text style={[styles.tabText, editMode === 'color' && styles.activeTabText]}>Colors</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, editMode === 'image' && styles.activeTab]}
          onPress={() => setEditMode('image')}
        >
          <ImageIcon size={20} color={editMode === 'image' ? '#1E40AF' : '#6B7280'} />
          <Text style={[styles.tabText, editMode === 'image' && styles.activeTabText]}>Images</Text>
        </TouchableOpacity>
      </View>

      {/* Editor Content */}
      <ScrollView style={styles.editorContent} showsVerticalScrollIndicator={false}>
        {editMode === 'layers' && renderLayersEditor()}
        {editMode === 'text' && renderTextEditor()}
        {editMode === 'color' && renderColorEditor()}
        {editMode === 'image' && renderImageEditor()}
      </ScrollView>

      {/* Share Buttons */}
      <View style={styles.shareContainer}>
        <Text style={styles.shareTitle}>Share to Social Media</Text>
        <View style={styles.shareButtons}>
          <TouchableOpacity 
            style={styles.shareButton}
            onPress={() => handleShare('facebook')}
          >
            <Text style={styles.shareButtonText}>Facebook</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.shareButton}
            onPress={() => handleShare('instagram')}
          >
            <Text style={styles.shareButtonText}>Instagram</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.shareButton}
            onPress={() => handleShare('twitter')}
          >
            <Text style={styles.shareButtonText}>Twitter</Text>
          </TouchableOpacity>
        </View>
      </View>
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
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: '#1E40AF',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  closeButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  saveButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  previewContainer: {
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  templatePreview: {
    aspectRatio: 1.91,
    borderRadius: 12,
    padding: 20,
    justifyContent: 'space-between',
  },
  previewTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  previewSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.9,
  },
  previewFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  previewPhoto: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  previewInfo: {
    flex: 1,
    marginLeft: 12,
  },
  previewName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  previewPosition: {
    fontSize: 12,
    opacity: 0.8,
  },
  previewLogo: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  editorTabs: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#1E40AF',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeTabText: {
    color: '#1E40AF',
  },
  editorContent: {
    flex: 1,
  },
  editorSection: {
    padding: 20,
  },
  editorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  editorDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
    lineHeight: 18,
  },
  layersList: {
    gap: 8,
    marginBottom: 20,
  },
  layerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 12,
  },
  layerIcon: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  layerName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  layerToggle: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  layerToggleText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  layerControls: {
    flexDirection: 'row',
    gap: 8,
  },
  controlButton: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  controlButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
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
  textInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
  },
  colorLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedColor: {
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  imageUpload: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    marginBottom: 12,
    gap: 12,
  },
  uploadText: {
    fontSize: 16,
    color: '#1F2937',
  },
  shareContainer: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  shareTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  shareButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  shareButton: {
    flex: 1,
    backgroundColor: '#1E40AF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  shareButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});