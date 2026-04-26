import { View, Text, Image, TouchableOpacity, ImageBackground } from 'react-native';

export default function DetalhesJogador({ route, navigation }) {

  const { jogador } = route.params;

  return (
    <ImageBackground
      source={{ uri: "https://img.freepik.com/fotos-gratis/vista-frontal-do-volei-na-areia-da-praia_23-2148662651.jpg" }}
      style={{ flex: 1 }}
    >

      <View style={{
        margin: 20,
        backgroundColor: "rgba(15,23,42,0.5)",
        borderRadius: 25,
        padding: 20,
        alignItems: "center"
      }}>

        <Image
          source={{ uri: jogador.imagem }}
          style={{ width: 120, height: 120, borderRadius: 60 }}
        />

        <Text style={{ color: "white", fontSize: 20, fontWeight: "bold" }}>
          {jogador.nome}
        </Text>

        <Text style={{ color: "#ccc" }}>{jogador.posicao}</Text>
        <Text style={{ color: "#ccc" }}>Idade: {jogador.idade}</Text>
        <Text style={{ color: "#ccc" }}>Time: {jogador.time}</Text>
        <Text style={{ color: "#ccc" }}>Cidade: {jogador.cidade}</Text>
        <Text style={{ color: "#ccc" }}>Altura: {jogador.altura}</Text>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            marginTop: 20,
            backgroundColor: "#3b82f6",
            padding: 12,
            borderRadius: 12
          }}
        >
          <Text style={{ color: "white" }}>Voltar</Text>
        </TouchableOpacity>

      </View>

    </ImageBackground>
  );
}