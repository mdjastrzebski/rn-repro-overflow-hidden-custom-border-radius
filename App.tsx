import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={[styles.item, styles.borderFull]}>
          <Text style={[styles.text, styles.background]}>
            Full Border - Background
          </Text>
        </View>
        <View style={[styles.item, styles.borderPartial]}>
          <Text style={[styles.text, styles.background]}>
            Partial Border - Background
          </Text>
        </View>
        <View style={[styles.item, styles.borderFull]}>
          <Text style={styles.text}>Full Border - No background</Text>
        </View>
        <View style={[styles.item, styles.borderPartial]}>
          <Text style={styles.text}>Partial Border - No background</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    rowGap: 20,
  },
  item: {
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'black',
  },
  borderFull: {
    borderRadius: 36,
  },
  borderPartial: {
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    borderBottomLeftRadius: 36,
  },
  text: {
    fontSize: 16,
    padding: 20,
  },
  background: {
    backgroundColor: 'lightblue',
  },
});

export default App;
