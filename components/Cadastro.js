import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { useState } from 'react';

export default function Cadastro({ navigation, setJogadores }) {

  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [altura, setAltura] = useState("");
  const [posicao, setPosicao] = useState("");

  function salvarJogador() {

    const novoJogador = {
      nome,
      cidade,
      altura,
      posicao,
      idade: 20,
      time: "Novo",
      imagem: "https://stardewvalleywiki.com/mediawiki/images/d/d2/Abigail_Happy.png"
    };

    setJogadores(prev => [...prev, novoJogador]);

    navigation.goBack();
  }

  return (
    <View style={{ padding: 20 }}>

      <TextInput placeholder="Nome" onChangeText={setNome} style={{ marginTop: 10 }} />
      <TextInput placeholder="Cidade" onChangeText={setCidade} style={{ marginTop: 10 }} />
      <TextInput placeholder="Altura" onChangeText={setAltura} style={{ marginTop: 10 }} />
      <TextInput placeholder="Posição" onChangeText={setPosicao} style={{ marginTop: 10 }} />

      <TouchableOpacity
        onPress={salvarJogador}
        style={{
          marginTop: 20,
          backgroundColor: "#3b82f6",
          padding: 14,
          borderRadius: 12
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>Salvar</Text>
      </TouchableOpacity>

    </View>
  );
}