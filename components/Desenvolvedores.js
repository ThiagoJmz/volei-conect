import { View, Text, StyleSheet } from "react-native";

export default function Desenvolvedores() {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Desenvolvedores</Text>

      <View style={styles.card}>
        <Text style={styles.nome}>Thiago Henrique        </Text>
        <Text style={styles.info}>Idade: 16 anos</Text>
        <Text style={styles.desc}>Criador do app</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nome}>Maria Alice Amorim   </Text>
        <Text style={styles.info}>Idade: 16 anos</Text>
        <Text style={styles.desc}>Responsável pelo estilo e pesquisa</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },

  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 20
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.08)",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15
  },

  nome: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white"
  },

  info: {
    color: "#ccc",
    marginTop: 5
  },
  card: {
  backgroundColor: "rgba(30,41,59,0.7)",
  borderRadius: 20,
  padding: 18,
  margin: 12,
  flexDirection: "row",
  alignItems: "center",

  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.08)",

  elevation: 8,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.4,
  shadowRadius: 8
},
  desc: {
    color: "#aaa",
    marginTop: 5
  }
});