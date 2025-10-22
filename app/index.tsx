import { Button } from "@react-navigation/elements";
import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  const [showData, setShowData] = React.useState(false);
  const [text, onChangeText] = React.useState("");
  const [inputData, setInputData] = React.useState("");

  const handleShowData = () => {
    setShowData((prev) => !prev);
  };

  const handleSubmit = () => {
    setInputData(text);
  };

  return (
    <View style={styles.container}>
      {/* Toggle Section */}
      <View style={styles.toggleSection}>
        <Button onPress={handleShowData}>
          {showData ? "Sembunyikan" : "Tampilkan"}
        </Button>
        {showData && <Text style={styles.greetingText}>Hello dut 👋</Text>}
      </View>

      {/* Input Section */}
      <View style={styles.formSection}>
        <Text style={styles.label}>Masukkan Nama:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ketik nama kamu di sini..."
          onChangeText={onChangeText}
          value={text}
        />
        <Button onPress={handleSubmit}>Submit</Button>

        {inputData !== "" && (
          <Text style={styles.resultText}>Hello {inputData} 😄</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  toggleSection: {
    alignItems: "center",
    marginBottom: 40,
    gap: 10,
  },
  greetingText: {
    fontSize: 20,
    fontWeight: "500",
    color: "#222",
    marginTop: 10,
  },
  formSection: {
    width: "100%",
    maxWidth: 300,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
    gap: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  input: {
    height: 45,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: "#fafafa",
  },
  resultText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#2b2b2b",
    textAlign: "center",
    marginTop: 10,
  },
});
