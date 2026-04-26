import { useState } from "react";
import TelaJogo from "./components/Jogo";
import Desenvolvedores from "./components/Desenvolvedores";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  TextInput,
  ImageBackground,
  StyleSheet,
  ScrollView
} from "react-native";

export default function App() {

  const [tela, setTela] = useState("jogadores");
  const [usuario, setUsuario] = useState(null);
  const [equipes, setEquipes] = useState([]);
  const [jogadorSelecionado, setJogadorSelecionado] = useState(null);

  const jogadores = [
    {
      nome: "Carlos",
      posicao: "Bloqueador",
      idade: 33,
      imagem: "https://stardewvalleywiki.com/mediawiki/images/4/47/Alex_Happy.png",
      cidade: "Maringá",
      time: "Goretti",
      altura: "1.90m"
    },
    {
      nome: "Hadassa",
      posicao: "Levantadora",
      idade: 28,
      imagem: "https://stardewvalleywiki.com/mediawiki/images/8/88/Abigail.png",
      cidade: "Maringá",
      time: "Goretti",
      altura: "1.52m"
    },
    {
      nome: "Thiago",
      posicao: "Defensor",
      idade: 26,
      imagem: "https://stardewvalleywiki.com/mediawiki/images/4/4f/Sebastian_Winter_01.png",
      cidade: "Maringá",
      time: "Goretti",
      altura: "1.77m"
    },
    {
      nome: "Gustavo",
      posicao: "Defensor",
      idade: 30,
      imagem: "https://stardewvalleywiki.com/mediawiki/images/f/f2/Shane_Beach_Pleased.png",
      cidade: "Maringá",
      time: "Arena Vôlei",
      altura: "1.83m"
    },
    {
      nome: "Alice",
      posicao: "Pivô",
      idade: 27,
      imagem: "https://stardewvalleywiki.com/mediawiki/images/1/1b/Robin.png",
      cidade: "Maringá",
      time: "Arena Vôlei",
      altura: "1.73m"
    },
    {
      nome: "Bruno",
      posicao: "Saque",
      idade: 24,
      imagem: "https://stardewvalleywiki.com/mediawiki/images/0/02/Sam.png",
      cidade: "Londrina",
      time: "Vôlei Pro",
      altura: "1.85m"
    }
  ];

  function TelaJogadores() {
    return (
      <View>
        <Text style={styles.topo}>Jogadores em destaque</Text>

        <FlatList
          data={jogadores}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={{ paddingBottom: 120 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => {
                setJogadorSelecionado(item);
                setTela("perfil");
              }}
            >
              <Image source={{ uri: item.imagem }} style={styles.imagem} />

              <View>
                <Text style={styles.nome}>{item.nome}</Text>
                <Text style={styles.posicao}>{item.posicao}</Text>
                <Text style={styles.posicao}>Idade: {item.idade}</Text>
                <Text style={styles.posicao}>{item.cidade}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  }

  function TelaPerfil() {
    if (!jogadorSelecionado) return null;

    return (
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <Text style={styles.topo}>Perfil</Text>

        <View style={styles.painel}>
          <Image source={{ uri: jogadorSelecionado.imagem }} style={styles.fotoGrande} />

          <Text style={styles.nome}>{jogadorSelecionado.nome}</Text>

          <Text style={styles.posicao}>{jogadorSelecionado.posicao}</Text>
          <Text style={styles.posicao}>Idade: {jogadorSelecionado.idade}</Text>
          <Text style={styles.posicao}>Time: {jogadorSelecionado.time}</Text>
          <Text style={styles.posicao}>Cidade: {jogadorSelecionado.cidade}</Text>
          <Text style={styles.posicao}>Altura: {jogadorSelecionado.altura}</Text>

          <TouchableOpacity onPress={() => setTela("jogadores")}>
            <Text style={styles.voltar}>Voltar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  function TelaCadastro() {
    const [nome, setNome] = useState("");
    const [cidade, setCidade] = useState("");
    const [posicao, setPosicao] = useState("");
    const [altura, setAltura] = useState("");
    const [nascimento, setNascimento] = useState("");

    function salvar() {
      if (!nome) return;

      setUsuario({
        nome,
        cidade,
        posicao,
        altura,
        nascimento
      });

      setTela("app");
    }

    return (
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <Text style={styles.topo}>Cadastro</Text>

        <View style={styles.painel}>
          <TextInput placeholder="Nome" placeholderTextColor="#ccc" style={styles.input} onChangeText={setNome} />
          <TextInput placeholder="Cidade" placeholderTextColor="#ccc" style={styles.input} onChangeText={setCidade} />
          <TextInput placeholder="Posição" placeholderTextColor="#ccc" style={styles.input} onChangeText={setPosicao} />
          <TextInput placeholder="Altura (ex: 1.75m)" placeholderTextColor="#ccc" style={styles.input} onChangeText={setAltura} />
          <TextInput placeholder="Data de nascimento" placeholderTextColor="#ccc" style={styles.input} onChangeText={setNascimento} />

          <TouchableOpacity style={styles.botao} onPress={salvar}>
            <Text style={styles.botaoTexto}>Salvar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  function TelaApp() {
    return (
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <Text style={styles.topo}>Perfil</Text>

        <View style={styles.painel}>
          <Text style={styles.nome}>{usuario?.nome || "Visitante"}</Text>
          <Text style={styles.posicao}>{usuario?.cidade}</Text>
          <Text style={styles.posicao}>Posição: {usuario?.posicao}</Text>
          <Text style={styles.posicao}>Altura: {usuario?.altura}</Text>
          <Text style={styles.posicao}>Nascimento: {usuario?.nascimento}</Text>
        </View>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => {
            if (!usuario) {
              alert("Faça o seu cadastro primeiro bobinho!");
              return;
            }

            const novaEquipe = {
              nome: "Equipe " + (equipes.length + 1),
              lider: usuario.nome,
              membros: [usuario.nome]
            };

            setEquipes([...equipes, novaEquipe]);
            setTela("jogo");
          }}
        >
          <Text style={styles.botaoTexto}>Criar equipe</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <ImageBackground
      source={{ uri: "https://img.freepik.com/fotos-gratis/vista-frontal-do-volei-na-areia-da-praia_23-2148662651.jpg" }}
      style={styles.background}
    >
      <View style={styles.overlay}>

        <View style={styles.container}>
          {tela === "jogadores" && <TelaJogadores />}
          {tela === "perfil" && <TelaPerfil />}
          {tela === "cadastro" && <TelaCadastro />}
          {tela === "app" && <TelaApp />}
          {tela === "devs" && <Desenvolvedores />}
          {tela === "jogo" && (
            <TelaJogo
              equipes={equipes}
              usuario={usuario}
              setEquipes={setEquipes}
            />
          )}
        </View>

        <View style={styles.menu}>
          <TouchableOpacity onPress={() => setTela("jogadores")}>
            <Text style={styles.menuText}>Início</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setTela("app")}>
            <Text style={styles.menuText}>Equipes</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setTela("cadastro")}>
            <Text style={styles.menuText}>Cadastro</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setTela("jogo")}>
            <Text style={styles.menuText}>Jogo</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setTela("devs")}>
            <Text style={styles.menuText}>Devs</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.7)" },

  container: {
    flex: 1,
    maxWidth: 420,
    alignSelf: "center",
    width: "100%"
  },

  topo: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    padding: 20,
    color: "white"
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 15,
    padding: 18,
    margin: 12,
    flexDirection: "row",
    alignItems: "center"
  },

  imagem: {
    width: 48,
    height: 48,
    borderRadius: 50,
    marginRight: 10
  },

  fotoGrande: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: "center",
    marginBottom: 10
  },

  nome: { fontSize: 16, fontWeight: "600", color: "white" },

  posicao: { fontSize: 12, color: "white", opacity: 0.8 },

  painel: {
    backgroundColor: "rgba(15,23,42,0.5)",
    borderRadius: 20,
    padding: 15,
    margin: 15
  },

  input: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 10,
    borderRadius: 10,
    color: "white",
    marginBottom: 10
  },

  botao: {
    backgroundColor: "#3b82f6",
    padding: 14,
    borderRadius: 14,
    margin: 15,
    alignItems: "center"
  },

  botaoTexto: { color: "white", fontWeight: "bold" },

  voltar: {
    color: "#3b82f6",
    marginTop: 10,
    textAlign: "center"
  },

  menu: {
    position: "absolute",
    bottom: 15,
    alignSelf: "center",
    width: "90%",
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "rgba(36,50,83,0.7)",
    padding: 12,
    borderRadius: 25
  },

  menuText: { color: "white", fontSize: 12 }
  
});