import { View, Text, Image, TouchableOpacity } from 'react-native';

export default function Geral({ navigation, jogadores }) {

  return (
    <View style={{ flex: 1, backgroundColor: "#020617" }}>

      <Text style={{
        textAlign: "center",
        fontSize: 22,
        fontWeight: "bold",
        color: "white",
        padding: 20
      }}>
        Jogadores em destaque
      </Text>

      <View style={{
        margin: 20,
        backgroundColor: "rgba(15,23,42,0.5)",
        borderRadius: 25,
        padding: 15
      }}>

        {!jogadores || jogadores.length === 0 ? (
          <Text style={{ color: "white", textAlign: "center" }}>
            Nenhum jogador encontrado
          </Text>
        ) : (
          jogadores.map((j, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => navigation.navigate("DetalhesJogador", { jogador: j })}
              style={{
                backgroundColor: "rgba(255,255,255,0.06)",
                borderRadius: 15,
                padding: 18,
                marginVertical: 8,
                flexDirection: "row",
                alignItems: "center"
              }}
            >

              {/* imagem segura */}
              {j.imagem ? (
                <Image
                  source={{ uri: j.imagem }}
                  style={{ width: 48, height: 48, borderRadius: 50 }}
                />
              ) : (
                <View style={{ width: 48, height: 48, borderRadius: 50, backgroundColor: "gray" }} />
              )}

              <View style={{ marginLeft: 10 }}>
                <Text style={{ color: "white", fontWeight: "bold" }}>{j.nome || "Sem nome"}</Text>
                <Text style={{ color: "#ccc" }}>{j.posicao || "-"}</Text>
                <Text style={{ color: "#ccc" }}>Idade: {j.idade || "-"}</Text>
                <Text style={{ color: "#ccc" }}>{j.cidade || "-"}</Text>
              </View>

            </TouchableOpacity>
          ))
        )}

      </View>

    </View>
  );
}