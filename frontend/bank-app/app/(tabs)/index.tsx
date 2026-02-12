import { ScrollView, StyleSheet } from 'react-native';
import Navbar from '@/components/Navbar';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Navbar />
      {/* Additional content will go here */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
});
