import { View, Text, Button, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue 👋</Text>
      <Text style={styles.subtitle}>Choisissez une section</Text>

      <View style={styles.buttonsContainer}>
        <View style={styles.button}>
          <Button
            title="Aller au Profil"
            onPress={() => navigation.navigate("Profile")}
            color="#1E88E5"
          />
        </View>

        <View style={styles.button}>
          <Button
            title="Aller aux Paramètres"
            onPress={() => navigation.navigate("Settings")}
            color="#43A047"
          />
        </View>
      </View>
    </View>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#F5F7FA"
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 30,
  },
  buttonsContainer: {
    width: "100%",
  },
  button: {
    marginVertical: 10,
  },
});
