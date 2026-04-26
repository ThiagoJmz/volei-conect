import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

export default function TelaJogo({ equipes, usuario, setEquipes }) {
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>

      <Text style={styles.titulo}>Regras do Vôlei</Text>

      <View style={styles.painel}>
        <Text style={styles.texto}>• 6 jogadores por equipe</Text>
        <Text style={styles.texto}>• Máximo de 3 toques na bola</Text>
        <Text style={styles.texto}>
          • O objetivo é fazer a bola cair na quadra adversária
        </Text>
      </View>

      <Text style={styles.titulo}>Equipes</Text>

      <View style={{ padding: 15 }}>
        {equipes.length === 0 ? (
          <Text style={styles.texto}>Nenhuma equipe criada</Text>
        ) : (
          equipes.map((e, i) => (
            <View key={i} style={styles.card}>
              
              <View style={{ flex: 1 }}>
                <Text style={styles.nome}>{e.nome}</Text>
                <Text style={styles.texto}>Líder: {e.lider}</Text>
                <Text style={styles.texto}>
                  Membros: {e.membros.join(", ")}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.botao}
                onPress={() => {
                  if (!usuario) return;

                  const novasEquipes = [...equipes];

                  if (!novasEquipes[i].membros.includes(usuario.nome)) {
                    novasEquipes[i].membros.push(usuario.nome);
                    setEquipes(novasEquipes);
                  }
                }}
              >
                <Text style={styles.botaoTexto}>Entrar</Text>
              </TouchableOpacity>

            </View>
          ))
        )}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  titulo: {
    color: "white",
    fontSize: 22,
    textAlign: "center",
    marginTop: 20,
    fontWeight: "bold"
  },

  texto: {
    color: "white",
    opacity: 0.8,
    fontSize: 12
  },

  nome: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16
  },

  painel: {
    backgroundColor: "rgba(15,23,42,0.5)",
    borderRadius: 20,
    padding: 15,
    margin: 15
  },

  card: {
    backgroundColor: "rgba(30,41,59,0.7)",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",

    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6
  },

  botao: {
    backgroundColor: "#06b6d4",
    padding: 10,
    borderRadius: 10
  },

  botaoTexto: {
    color: "white",
    fontWeight: "bold"
  }
});