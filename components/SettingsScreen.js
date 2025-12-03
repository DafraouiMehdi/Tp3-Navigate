import { View, Text, Button, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

function SettingsScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Paramètres</Text>
      <Text style={styles.subtitle}>Gérez vos préférences</Text>

      <View style={styles.buttonsContainer}>
        <View style={styles.button}>
          <Button
            title="Retour"
            onPress={() => navigation.goBack()}
            color="#6A1B9A"
          />
        </View>
      </View>
    </View>
  );
}

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#F3E5F5",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#4A148C"
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 40,
  },
  buttonsContainer: {
    width: "100%",
  },
  button: {
    marginVertical: 10,
  },
});
