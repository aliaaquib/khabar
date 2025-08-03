import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

const FullCoverageScreen = () => {
  const params = useLocalSearchParams();
  const router = useRouter();

  // In a real app, you might fetch more details using the story ID
  const { title, summary, image, publisher, timestamp } = params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Full Coverage</Text>
      </View>
      <ScrollView>
        {typeof image === 'string' && <Image source={{ uri: image }} style={styles.image} />}
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.publisher}>{publisher} - {timestamp}</Text>
          <Text style={styles.summary}>{summary}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    padding: 8,
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  image: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  publisher: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  summary: {
    fontSize: 17,
    lineHeight: 26,
    color: '#333',
  },
});

export default FullCoverageScreen;
